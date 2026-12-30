LESSONS["firebase"] = [
    ["Dùng Firebase", "Using Firebase", [
      ["Firestore", "Firestore",
        "Firestore lưu document trong collection và đẩy thay đổi về client ngay. Tính tiền theo số document đọc, nên luôn có `limit`.",
        "Firestore stores documents in collections and pushes changes to clients. Billing counts documents read, so always set a `limit`.",
        [[`import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp, where } from "firebase/firestore";

await addDoc(collection(db, "messages"), { room: "a", text, uid: user.uid, at: serverTimestamp() });

const latest = query(collection(db, "messages"), where("room", "==", "a"), orderBy("at", "desc"), limit(50));
const stop = onSnapshot(latest, (snap) => show(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));`, ""]]],
      ["Security Rules", "Security Rules",
        "Config của Firebase trong web là công khai, rule mới là thứ bảo vệ dữ liệu. Không để rule cho phép tất cả sau khi thử xong. Kiểm tra cả dữ liệu ghi vào.",
        "The Firebase config in a web page is public; rules protect the data. Don't leave open rules after testing. Validate written data too.",
        [[`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == request.resource.data.uid
                    && request.resource.data.text.size() < 1000;
      allow update, delete: if request.auth.uid == resource.data.uid;
    }
  }
}`, ""]]],
      ["Emulator và deploy", "Emulators and deploying",
        "Emulator chạy Firestore, Auth, Functions trên máy, không tốn tiền và thử được rule. Đặt cảnh báo ngân sách, vì cảnh báo không tự ngắt dịch vụ.",
        "Emulators run Firestore, Auth and Functions locally for free and let you test rules. Set budget alerts, but note that alerts don't stop the service.",
        [[`npx firebase init
npx firebase emulators:start
npx firebase deploy --only firestore:rules,hosting`, "", "sh"]]]
    ]]
];
