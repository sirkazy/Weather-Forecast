// CallComponent.js
import React, { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../AuthContext";
import { ChatContext } from "../ChatContext";
import {collection,doc,setDoc,getDoc,addDoc,onSnapshot,deleteDoc,getDocs} from "firebase/firestore";
import { db } from "../FirebaseConfig";

const servers = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

const Call = () => {
  const { currentUser } = useContext(AuthContext);
  const { data } = useContext(ChatContext);
  const pc = useRef(new RTCPeerConnection(servers));
  const localAudioRef = useRef(null);
  const remoteAudioRef = useRef(null);
  const [callStarted, setCallStarted] = useState(false);

  const roomId = data.chatId;

  const startMic = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => pc.current.addTrack(track, stream));
    localAudioRef.current.srcObject = stream;
  };

  const createCall = async () => {
    await startMic();

    const callDoc = doc(db, "calls", roomId);
    const offerCandidates = collection(callDoc, "offerCandidates");
    const answerCandidates = collection(callDoc, "answerCandidates");

    pc.current.onicecandidate = (event) => {
      if (event.candidate) {
        addDoc(offerCandidates, event.candidate.toJSON());
      }
    };

    const offer = await pc.current.createOffer();
    await pc.current.setLocalDescription(offer);

    await setDoc(callDoc, {
      offer,
      callStartedBy: currentUser.uid,
      callStatus: "ringing",
    });

    onSnapshot(callDoc, (snapshot) => {
      const data = snapshot.data();
      if (data?.answer && !pc.current.currentRemoteDescription) {
        pc.current.setRemoteDescription(new RTCSessionDescription(data.answer));
        setCallStarted(true);
      }
    });

    onSnapshot(answerCandidates, (snapshot) => {
      snapshot.docChanges().forEach(change => {
        if (change.type === "added") {
          const candidate = new RTCIceCandidate(change.doc.data());
          pc.current.addIceCandidate(candidate);
        }
      });
    });
  };

  const joinCall = async () => {
    await startMic();

    const callDoc = doc(db, "calls", roomId);
    const callData = (await getDoc(callDoc)).data();

    const offerCandidates = collection(callDoc, "offerCandidates");
    const answerCandidates = collection(callDoc, "answerCandidates");

    pc.current.onicecandidate = (event) => {
      if (event.candidate) {
        addDoc(answerCandidates, event.candidate.toJSON());
      }
    };

    pc.current.ontrack = (event) => {
      remoteAudioRef.current.srcObject = event.streams[0];
    };

    await pc.current.setRemoteDescription(new RTCSessionDescription(callData.offer));
    const answer = await pc.current.createAnswer();
    await pc.current.setLocalDescription(answer);
    await setDoc(callDoc, { answer, callStatus: "accepted" }, { merge: true });
    setCallStarted(true);

    onSnapshot(offerCandidates, (snapshot) => {
      snapshot.docChanges().forEach(change => {
        if (change.type === "added") {
          const candidate = new RTCIceCandidate(change.doc.data());
          pc.current.addIceCandidate(candidate);
        }
      });
    });
  };

  const endCall = async () => {
    const tracks = localAudioRef.current?.srcObject?.getTracks();
    tracks?.forEach(track => track.stop());
    pc.current.close();
    setCallStarted(false);

    const callDoc = doc(db, "calls", roomId);
    await deleteDoc(callDoc);
  };

  return (
    <div>
      <h3>Audio Call</h3>
      <audio ref={localAudioRef} autoPlay muted></audio>
      <audio ref={remoteAudioRef} autoPlay></audio>
      {!callStarted ? (
        <>
          <button onClick={createCall}>Start Call</button>
          <button onClick={joinCall}>Join Call</button>
        </>
      ) : (
        <button onClick={endCall}>End Call</button>
      )}
    </div>
  );
};

export default Call;
