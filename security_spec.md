# Security Specification — NusaQuest TKA Firestore

## 1. Data Invariants & RBAC
1. **Super Admin (`irwanquiz10@gmail.com`)**: Memiliki kuasa penuh (`create`, `read`, `update`, `delete`) atas seluruh koleksi (`packages`, `materials`, `results`, `appConfig`, `teachers`, `teacherAuth`, `authorizedEmails`, `admins`).
2. **Admin Biasa / Guru Terverifikasi**:
   - Dapat membaca paket, materi, dan hasil siswa.
   - Pada `/packages/{packageId}`, hanya dapat membuat paket, menambah butir soal (`questions.size() >= existing().questions.size()`), dan mengubah status penggunaan paket (`active: true/false`), **tidak dapat menghapus paket maupun menghapus butir soal**.
   - Pada `/materials/{materialId}`, dapat menambah/mengedit materi tanpa menghapus materi maupun bab yang sudah ada (`chapters.size() >= existing().chapters.size()`).
   - Pada `/results/{resultId}`, **tidak dapat menghapus** data hasil ujian siswa (`allow delete: if isSuperAdmin()`).
3. Siswa hanya dapat membaca paket soal yang `active == true` dan mengirimkan hasil ujian miliknya dengan validasi skema ketat.
4. Akun guru (`/teachers/{teacherId}`), `/teacherAuth/{authKey}` (tanpa PII, `list` dinonaktifkan), email terotorisasi (`/authorizedEmails/{emailId}`), serta pengaturan sensitif (`/appConfig/adminSettings`) hanya dapat ditulis/dikelola oleh Super Admin.

## 2. Adversarial Payloads Blocked by Rules
1. Shadow field injection pada `results` (`{ ..., isAdmin: true }`) -> `PERMISSION_DENIED` (`hasOnly`).
2. Score tampering di luar batas (`score: 999` atau `score: -10`) -> `PERMISSION_DENIED`.
3. ID poisoning (`packageId` > 128 karakter atau mengandung `/..`) -> `PERMISSION_DENIED` (`isValidId`).
4. Unverified email admin spoof (`email_verified: false`) -> `PERMISSION_DENIED`.
5. Admin biasa menghapus paket (`delete /packages/{id}`) atau menghapus materi (`delete /materials/{id}`) -> `PERMISSION_DENIED` (`isSuperAdmin()` only).
6. Admin biasa menghapus butir soal (`questions.size() < existing().questions.size()`) -> `PERMISSION_DENIED`.
7. Admin biasa menghapus hasil siswa (`delete /results/{id}`) -> `PERMISSION_DENIED`.
8. Non-admin membaca daftar hasil siswa (`list /results`) -> `PERMISSION_DENIED`.
9. Non-superadmin membaca `teachers` (`email`, `school`), `list /teacherAuth`, atau `adminSettings` (`webhookUrl`) -> `PERMISSION_DENIED`.
10. Mengubah `id` dokumen saat `update` -> `PERMISSION_DENIED` (`incoming().id == existing().id`).
11. String oversized (> batas maksimal) untuk DoW resource exhaustion -> `PERMISSION_DENIED`.
12. Guru non-superadmin menambah/menghapus `authorizedEmails` atau `teacherAuth` -> `PERMISSION_DENIED`.
