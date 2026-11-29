import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from 'firebase/auth'
import { addDoc, getFirestore,collection } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyC1DhW1vVlfck1r-5mKyXcOY3TYwnHp1yc",
  authDomain: "netflix-clone-38d9a.firebaseapp.com",
  projectId: "netflix-clone-38d9a",
  storageBucket: "netflix-clone-38d9a.firebasestorage.app",
  messagingSenderId: "1037179093570",
  appId: "1:1037179093570:web:32a57527e66a5d52ffa3db"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore(app);
const signup = async (name,email,password)=>{
    try {
        const response = await createUserWithEmailAndPassword(auth, email,password);
        const user = response.user;
        await addDoc(collection(db,"user"),{
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const login = async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const logout = ()=>{
    signOut(auth);
}

export {auth, db, signup, login, logout};