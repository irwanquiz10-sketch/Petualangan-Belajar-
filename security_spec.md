# Security Specification — NusaQuest TKA Firestore

## 1. Data Invariants
1. Paket soal (`/packages/{packageId}`) hanya dapat dibuat, diubah, atau dihapus oleh admin/guru terverifikasi. Siswa hanya dapat membaca paket soal yang `active == true`.
2. Materi dan kisi-kisi (`/materials/{materialId}`) dapat dibaca untuk pembelajaran, tetapi hanya admin/guru terverifikasi yang dapat membuat, mengubah, atau menghapusnya.
3. Pengaturan ujian (`/appConfig/examSettings`) hanya dapat diubah oleh admin/guru terverifikasi.
4. Pengaturan sensitif (`/appConfig/adminSettings` berisi webhook URL) hanya dapat dibaca dan ditulis oleh admin/guru terverifikasi.
5. Hasil ujian siswa (`/results/{resultId}`) dapat dibuat saat siswa menyelesaikan ujian dengan validasi skema ketat (`score` 0–100, `status` `TUNTAS` atau `REMEDIAL`, tanpa field tambahan/shadow), sementara pembacaan daftar, pengeditan, dan penghapusan hanya boleh dilakukan oleh admin/guru terverifikasi.
6. Akun guru (`/teachers/{teacherId}`) dan daftar email terotorisasi (`/authorizedEmails/{emailId}`) hanya dapat dikelola oleh Super Admin (`irwanquiz10@gmail.com`).

## 2. Adversarial Payloads Blocked by Rules
1. Shadow field injection pada `results` (`{ ..., isAdmin: true }`) -> `PERMISSION_DENIED` (`hasOnly`).
2. Score tampering di luar batas (`score: 999` atau `score: -10`) -> `PERMISSION_DENIED`.
3. ID poisoning (`packageId` > 128 karakter atau mengandung `/..`) -> `PERMISSION_DENIED` (`isValidId`).
4. Unverified email admin spoof (`email_verified: false`) -> `PERMISSION_DENIED`.
5. Non-admin membaca daftar hasil siswa (`list /results`) -> `PERMISSION_DENIED`.
6. Non-admin membaca `teachers` (`passwordHash`) -> `PERMISSION_DENIED`.
7. Non-admin memodifikasi `packages` atau `materials` -> `PERMISSION_DENIED`.
8. Non-admin membaca atau mengubah `adminSettings` (`webhookUrl`) -> `PERMISSION_DENIED`.
9. Mengubah `id` dokumen saat `update` -> `PERMISSION_DENIED` (`incoming().id == existing().id`).
10. String oversized (> batas maksimal) untuk DoW resource exhaustion -> `PERMISSION_DENIED`.
11. Status ujian tidak valid (`status: "HACKED"`) -> `PERMISSION_DENIED`.
12. Guru non-superadmin menambah/menghapus `authorizedEmails` -> `PERMISSION_DENIED`.
