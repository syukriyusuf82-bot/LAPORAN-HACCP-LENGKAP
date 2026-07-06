const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, updateDoc, doc } = require('firebase/firestore');

const firebaseConfig = require('./firebase-applet-config.json');

const config = {
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId,
};

const app = initializeApp(config);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function makeAdmin() {
  const usersRef = collection(db, 'users');
  const snapshot = await getDocs(usersRef);
  
  snapshot.forEach(async (userDoc) => {
    const data = userDoc.data();
    if (data.email && data.email.toLowerCase() === 'syukriyusuf82@gmail.com') {
      console.log('Updating user:', data.email);
      await updateDoc(doc(db, 'users', userDoc.id), {
        role: 'ADMIN',
        status: 'AKTIF'
      });
      console.log('User updated successfully');
    }
  });
}

makeAdmin().catch(console.error);
