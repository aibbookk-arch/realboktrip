// Firebase 연결 정보 (웹에 공개돼도 되는 값 — 실제 보호는 Firestore 보안 규칙이 함)
export const firebaseConfig = {
  apiKey: "AIzaSyD8mN_0i-pumLlZW7t7lWtMmWUCPxXE23Q",
  authDomain: "realboktrip.firebaseapp.com",
  projectId: "realboktrip",
  storageBucket: "realboktrip.firebasestorage.app",
  messagingSenderId: "425634312927",
  appId: "1:425634312927:web:a3135ec28b7699af942f6a"
};

// 링크 없이 열어도 들어갈 우리 여행 공간 (새 공간이 여러 개 생기지 않게)
export const defaultSpace = "anpdxhxgutuahe55";
