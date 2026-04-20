# chatK — AI Chat Plugin for Acode

> **Author:** Fikri Wardana · [github.com/fikriwardana](https://github.com/fikriwardana)
> **Version:** 1.0.0
> **License:** MIT

AI chat assistant terminal-style untuk [Acode](https://acode.app) (Android code editor).
UI Catppuccin Mocha · 7 provider · Streaming real-time · Reasoning UI · Editor integration.

---

## Fitur

- **Free-tier first** — katalog model gratis OpenRouter di-fetch & di-cache otomatis setiap hari
- **Streaming** — respons muncul kata per kata secara real-time
- **Reasoning UI** — blok 🧠 Thinking yang bisa di-expand untuk model DeepSeek R1, dll
- **Editor integration** — select kode → tanya tentang kode itu; insert output AI langsung ke editor
- **Copy & Insert** — setiap code block punya tombol Copy (WebView-safe) dan Insert ke editor
- **7 provider** — OpenRouter · NVIDIA NIM · Groq · Ollama · DeepSeek · Gemini · Custom
- **Quick actions** — chip Jelaskan Kode, Cari Bug, Optimasi, Refactor
- **Keyboard shortcuts** — `Ctrl+Shift+A` toggle panel, `Ctrl+Shift+E` explain selection

---

## Instalasi

1. Download file `chatK-v1.0.0.zip`
2. Buka Acode di Android
3. Tap **☰ Menu → Settings → Plugins**
4. Tap ikon **+** atau **Install from file**
5. Pilih file zip yang sudah didownload
6. Restart Acode jika diminta
7. Tap tombol **`⌨`** yang muncul di kanan bawah layar untuk membuka panel chatK

---

## Cara Mendapatkan API Key

### 1. OpenRouter *(Direkomendasikan — model gratis terbanyak)*

1. Buka [https://openrouter.ai](https://openrouter.ai) dan buat akun (gratis, tanpa kartu kredit)
2. Setelah login, buka [https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)
3. Tap **Create Key** → beri nama bebas → tap **Create**
4. Copy API key yang muncul (format: `sk-or-v1-...`)
5. Buka chatK → tap **⚙️** di header → pilih **Provider: OpenRouter**
6. Paste key di kolom **API Key** → tap **Save Settings**

**Model gratis terbaik:**

| Model ID | Context | Keunggulan |
|---|---|---|
| `meta-llama/llama-4-scout:free` | 10M token | Tercepat, bagus untuk kode |
| `deepseek/deepseek-chat:free` | 64K token | Sangat bagus untuk coding |
| `qwen/qwen-3-235b-a22b:free` | 128K token | Model besar, multibahasa |
| `moonshotai/kimi-k2.5:free` | 128K token | Reasoning, logika kuat |
| `mistralai/mistral-large-3:free` | 128K token | Seimbang semua tugas |

> Model gratis punya rate limit ~20 req/menit. Jika kena limit, ganti model atau tunggu.

---

### 2. NVIDIA NIM *(Bagus untuk model reasoning)*

1. Buka [https://build.nvidia.com](https://build.nvidia.com) dan buat akun (gratis)
2. Buka halaman model, contoh: [https://build.nvidia.com/meta/llama-3_1-70b-instruct](https://build.nvidia.com/meta/llama-3_1-70b-instruct)
3. Di sisi kanan halaman, tap **Get API Key → Generate Key**
4. Copy key yang muncul
5. Di chatK → **⚙️ → Provider: NVIDIA NIM** → paste key → **Save**

**Model yang tersedia:**

| Model ID | Keterangan |
|---|---|
| `meta/llama-3.1-70b-instruct` | Default, paling stabil |
| `meta/llama-3.3-70b-instruct` | Versi terbaru, lebih pintar |
| `meta/llama-3.1-8b-instruct` | Paling cepat dan ringan |
| `deepseek-ai/deepseek-r1` | Reasoning — tampil blok Thinking |
| `mistralai/mistral-7b-instruct-v0.3` | Alternatif ringan |
| `google/gemma-2-9b-it` | Alternatif dari Google |

---

### 3. Groq *(Inferensi tercepat di free tier)*

1. Buka [https://console.groq.com](https://console.groq.com) dan buat akun (gratis)
2. Di sidebar kiri, tap **API Keys → Create API Key**
3. Beri nama → tap **Submit** → copy key (format: `gsk_...`)
4. Di chatK → **⚙️ → Provider: Groq** → paste key → **Save**

> **Limit:** 20 request/menit. Plugin otomatis memperingatkan jika mendekati batas.

**Model yang tersedia:**

| Model ID | Keterangan |
|---|---|
| `llama-3.3-70b-versatile` | Default, terbaik untuk chat umum |
| `llama-3.1-8b-instant` | Tercepat, cocok untuk pertanyaan singkat |
| `llama3-70b-8192` | Stabil, konteks 8K |
| `mixtral-8x7b-32768` | Konteks panjang 32K |
| `gemma2-9b-it` | Ringan dari Google |

---

### 4. Ollama *(Lokal, 100% gratis, 100% private — tidak perlu internet)*

1. Download dan install [Ollama](https://ollama.com/download) di PC/Mac/Linux
2. Buka terminal di PC, jalankan model:
   ```bash
   ollama run llama3
   # atau model lain
   ollama run deepseek-r1
   ollama run mistral
   ```
3. Agar bisa diakses dari HP Android (pastikan satu WiFi), jalankan:
   ```bash
   OLLAMA_ORIGINS=* OLLAMA_HOST=0.0.0.0 ollama serve
   ```
4. Cek IP PC kamu di terminal:
   - Windows: `ipconfig` → cari IPv4 Address
   - Mac/Linux: `ifconfig` atau `ip addr` → cari inet di interface WiFi
5. Di chatK → **⚙️ → Provider: Ollama**
6. Isi **Base URL** dengan `http://IP_PC_KAMU:11434` (contoh: `http://192.168.1.10:11434`)
7. Tap **Save** — model akan otomatis terdeteksi dari server Ollama kamu

> Tidak perlu API key untuk Ollama.

---

### 5. DeepSeek Direct *(Berbayar tapi paling murah)*

1. Buka [https://platform.deepseek.com](https://platform.deepseek.com) dan buat akun
2. Masuk ke **Billing → Top Up** — minimal $2 (harga ~10× lebih murah dari OpenAI)
3. Buka **API Keys → Create new API key** → copy key
4. Di chatK → **⚙️ → Provider: DeepSeek Direct** → paste key → **Save**

**Model:**

| Model ID | Keterangan |
|---|---|
| `deepseek-chat` | DeepSeek V3 — untuk coding & chat |
| `deepseek-reasoner` | DeepSeek R1 — reasoning, tampil blok Thinking |

---

### 6. Gemini *(Free tier Google — 60 req/menit)*

1. Buka [https://aistudio.google.com](https://aistudio.google.com) (login dengan akun Google)
2. Di pojok kiri bawah, tap **Get API key**
3. Tap **Create API key in new project**
4. Copy key yang muncul (format: `AIzaSy...`)
5. Di chatK → **⚙️ → Provider: Gemini** → paste key → **Save**

**Model:**

| Model ID | Keterangan |
|---|---|
| `gemini-2.0-flash` | Default, cepat dan gratis |
| `gemini-2.0-flash-lite` | Lebih ringan dan cepat |
| `gemini-1.5-flash` | Stabil, sudah teruji |
| `gemini-2.5-pro-preview` | Terkuat (berbayar per request) |

---

### 7. Custom Provider *(Endpoint OpenAI-compatible apapun)*

Untuk backend lokal seperti [LM Studio](https://lmstudio.ai), [Jan](https://jan.ai), [LocalAI](https://localai.io), [vLLM](https://docs.vllm.ai), [text-generation-webui](https://github.com/oobabooga/text-generation-webui), dll.

1. Jalankan backend lokal dan pastikan endpoint `/v1/chat/completions` aktif
2. Di chatK → **⚙️ → Provider: Custom (OpenAI-compat)**
3. Isi **Base URL** dengan alamat server (contoh: `http://localhost:1234/v1`)
4. Isi **API Key** — bisa diisi bebas jika server tidak butuh autentikasi
5. Isi **Model** dengan nama model yang di-serve
6. Tap **Save**

---

## Cara Penggunaan Lengkap

### Membuka & Menutup Panel

- Tap tombol **`⌨`** (terminal icon) di kanan bawah layar → panel chatK muncul dari sisi kanan
- Tap area gelap di luar panel, atau tap tombol **✕** di header → panel menutup
- **Keyboard:** `Ctrl+Shift+A` untuk toggle buka/tutup

---

### Chat Biasa

1. Ketik pertanyaan di input box (ada prompt `❯` di depannya)
2. Tekan **Enter** untuk mengirim, atau tap tombol **↑**
3. Gunakan **Shift+Enter** untuk pindah baris tanpa mengirim

---

### Chat dengan Kode dari Editor

1. Buka file kode di Acode editor
2. Select baris kode yang ingin ditanyakan (tap lama → select, atau drag)
3. Context bar `📎 N lines selected` otomatis muncul di atas input chatK
4. Ketik pertanyaan seperti biasa — kode yang di-select otomatis ikut dikirim ke AI
5. **Contoh penggunaan:**
   - Select fungsi → ketik *"ada bug ga di kode ini?"*
   - Select semua kode → ketik *"jelaskan cara kerja kode ini"*
   - Select satu baris error → ketik *"kenapa error ini bisa terjadi?"*

**Keyboard shortcut:** `Ctrl+Shift+E` langsung explain kode yang sedang di-select

---

### Quick Action Chips

Tap chip di atas input untuk langsung mengisi perintah:

| Chip | Perintah | Fungsi |
|---|---|---|
| **Jelaskan Kode** | `/explain` | Minta AI menjelaskan kode yang di-select |
| **Cari Bug** | `/fix` | Minta AI menemukan dan memperbaiki bug |
| **Optimasi** | `/optimize` | Minta AI mengoptimalkan performa kode |
| **Refactor** | `/refactor` | Minta AI merapikan struktur kode |

---

### Copy & Insert Code Block

Setiap code block di jawaban AI punya dua tombol:

- **Copy** — copy seluruh kode ke clipboard (menggunakan fallback `execCommand` agar works di Acode WebView)
- **Insert** — insert kode langsung ke posisi kursor di file aktif editor

---

### Reasoning / Thinking Block

Saat menggunakan model reasoning (DeepSeek R1, dll):

1. Blok **🧠 Thinking...** muncul di atas jawaban saat AI sedang berpikir
2. Tap blok tersebut untuk **expand** dan lihat proses berpikir AI secara lengkap
3. Tap lagi untuk **collapse**
4. Setelah selesai berubah jadi **"Thought for ~Xs"** (estimasi waktu berpikir)

---

### Mengubah Settings

1. Tap **⚙️** di header panel
2. Ubah pengaturan yang diinginkan:

| Setting | Deskripsi |
|---|---|
| **Provider** | Pilih API yang digunakan |
| **API Key** | Key untuk provider yang dipilih (disimpan terenkripsi) |
| **Model** | ID model — dropdown otomatis untuk semua provider |
| **Base URL** | Endpoint custom (khusus Ollama dan Custom provider) |
| **Temperature** | Kreativitas AI: `0.0` = deterministik, `1.0` = kreatif |
| **Stream** | Toggle streaming real-time on/off |
| **System Prompt** | Instruksi yang selalu dikirim di awal setiap percakapan |

3. Tap **Save Settings**

---

### Hapus Riwayat Chat

Tap ikon **🗑** di header → semua pesan dihapus, percakapan baru dimulai.

---

### Keyboard Shortcuts (di Acode)

| Shortcut | Aksi |
|---|---|
| `Ctrl+Shift+A` | Toggle buka/tutup panel chatK |
| `Ctrl+Shift+E` | Explain kode yang sedang di-select di editor |

---

## Struktur File

```
chatK-v1.0.0/
├── plugin.json     # Manifest plugin Acode
├── main.js         # Bundle lengkap — UI, semua provider, dan CSS di-inline
├── assets/
│   └── icon.svg
└── readme.md
```

> CSS sengaja di-bundle ke dalam `main.js` (tidak ada file `.css` terpisah).
> Ini agar tidak gagal load di Acode WebView yang path-nya berbeda dari browser biasa.

---

## Keamanan

API key disimpan dengan enkripsi XOR di `localStorage` — tidak kriptografis sempurna, tapi melindungi dari pembacaan casual. **Jangan gunakan plugin ini di perangkat bersama atau tidak terpercaya.**

---

## Lisensi

MIT — bebas digunakan, bebas dimodifikasi, tanpa garansi.

---

*Made with ❤️ by [Fikri Wardana](https://github.com/fikriwardana)*
