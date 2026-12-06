import type { Locale } from "@/i18n/routing";

export type LegalSection = {
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type LegalDocumentCopy = {
  metadata: { title: string; description: string };
  title: string;
  intro: string;
  lastUpdatedLabel: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
  contactTitle: string;
  contactLead: string;
};

export type LegalCopy = Record<"privacy" | "terms", LegalDocumentCopy>;

export const LEGAL_COPY: Record<Locale, LegalCopy> = {
  id: {
    privacy: {
      metadata: {
        title: "Kebijakan Privasi",
        description: "Pelajari data yang Tampiloka kumpulkan dari akun email dan kata sandi, login Google dengan cakupan minimal, workspace dan operasional POS, serta cara kami menjaga, membagikan, dan menghapus data tersebut.",
      },
      title: "Kebijakan Privasi",
      intro: "Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan saat Anda memakai Tampiloka, mengapa data itu diperlukan, dan pilihan yang Anda miliki atas data tersebut.",
      lastUpdatedLabel: "Terakhir diperbarui",
      lastUpdated: "6 Desember 2026",
      contactTitle: "Hubungi kami",
      contactLead: "Untuk pertanyaan tentang kebijakan ini, atau untuk meminta akses, pembaruan, atau penghapusan data pribadi Anda, kirim email ke",
      sections: [
        {
          title: "Siapa kami dan ruang lingkup kebijakan ini",
          paragraphs: [
            "Tampiloka adalah studio web independen yang menyediakan situs tampiloka.site dan layanan workspace untuk usaha, termasuk fitur operasional seperti katalog, stok, pesanan, dan point-of-sale (POS). Kebijakan ini berlaku untuk situs ini dan layanan workspace yang menggunakan akun Tampiloka.",
            "Jika Anda memakai workspace untuk usaha Anda, Anda menentukan data operasional apa yang dimasukkan ke dalamnya. Data yang masuk ke workspace Anda hanya diproses untuk menyediakan fitur tersebut kepada Anda dan anggota workspace yang Anda izinkan.",
          ],
        },
        {
          title: "Data yang kami kumpulkan",
          paragraphs: [
            "Jenis data yang kami kumpulkan bergantung pada fitur yang Anda gunakan:",
          ],
          bullets: [
            "Data akun. Nama, alamat email, dan kata sandi bila Anda masuk dengan email dan kata sandi. Kata sandi diproses oleh sistem autentikasi dalam bentuk hash dan tidak ditampilkan kembali kepada kami.",
            "Data login Google. Bila Anda memilih masuk dengan Google, kami menerima pengenal akun Google, alamat email, serta nama dan foto profil bila tersedia, sesuai cakupan izin yang Anda setujui.",
            "Data workspace dan operasional usaha. Data yang Anda atau anggota workspace buat dan masukkan, misalnya profil usaha, katalog produk, stok, transaksi dan pesanan POS, formulir dan responsnya, pengaturan workspace, serta data pelanggan sebatas yang Anda masukkan.",
            "Data komunikasi. Isi pesan yang Anda kirim kepada kami melalui email, WhatsApp, atau formulir kontak.",
            "Data teknis. Alamat IP, informasi peramban dan perangkat, waktu akses, dan log teknis yang diperlukan untuk menjalankan dan mengamankan layanan.",
          ],
        },
        {
          title: "Bagaimana kami menggunakan data Anda",
          paragraphs: [
            "Kami menggunakan data pribadi untuk membuat dan mengamankan akun Anda, menyediakan fitur workspace dan operasional usaha, memberi dukungan, mengirim pemberitahuan layanan yang penting, mencegah penyalahgunaan, serta memelihara dan meningkatkan keandalan layanan.",
            "Kami tidak menjual data pribadi Anda kepada pihak mana pun. Kami juga tidak menggunakan data workspace atau operasional usaha Anda untuk iklan bertarget.",
          ],
        },
        {
          title: "Login dengan Google",
          paragraphs: [
            "Login Google bersifat pilihan. Anda tetap dapat masuk dengan email dan kata sandi bila fitur tersebut tersedia untuk akun Anda. Bila Anda memilih login Google, kami hanya meminta cakupan berikut. Kami tidak meminta akses ke Gmail, Drive, Kalender, atau layanan Google lain. Pemrosesan data oleh Google saat Anda masuk tunduk pada kebijakan Google:",
          ],
          bullets: [
            "openid — memverifikasi identitas Anda saat masuk.",
            "email — mengetahui alamat email yang terhubung dengan akun Anda serta menggunakannya sebagai identitas akun.",
            "profile — menampilkan nama dan foto profil Anda di akun Tampiloka.",
          ],
        },
        {
          title: "Cookie dan penyimpanan di browser",
          paragraphs: [
            "Kami menggunakan cookie sesi untuk menjaga Anda tetap masuk dan melindungi sesi Anda. Cookie ini diperlukan agar login dan fitur akun dapat berjalan, sehingga Anda tidak dapat menonaktifkannya sambil tetap memakai fitur yang membutuhkan login.",
            "Sebagian fitur juga dapat menyimpan data di browser Anda, misalnya pilihan bahasa, cache tampilan template publik, atau cadangan sementara saat Anda mengedit formulir. Data tersebut tersimpan di perangkat Anda dan dapat Anda hapus melalui pengaturan browser. Situs ini tidak memasang cookie iklan pihak ketiga untuk pelacakan lintas situs.",
          ],
        },
        {
          title: "Pembagian data",
          paragraphs: [
            "Kami membagikan data pribadi hanya bila diperlukan untuk menjalankan layanan, misalnya kepada penyedia hosting, database, dan autentikasi — termasuk Google untuk login Google — yang memproses data atas nama kami dan terikat kewajiban melindungi data tersebut.",
            "Data workspace dipisahkan per workspace dan hanya dapat diakses oleh anggota yang Anda izinkan. Akses oleh tim Tampiloka dibatasi pada keperluan menjalankan, mendukung, dan mengamankan layanan. Kami dapat mengungkapkan data bila diwajibkan hukum, untuk melindungi hak dan keamanan pengguna, atau dengan persetujuan Anda.",
          ],
        },
        {
          title: "Penyimpanan, retensi, dan keamanan",
          paragraphs: [
            "Kami menyimpan data pribadi selama akun atau workspace Anda aktif dan selama data itu diperlukan untuk tujuan pada kebijakan ini. Catatan yang wajib disimpan oleh hukum, misalnya catatan transaksi untuk keperluan pajak dan pembukuan, dapat disimpan selama jangka waktu yang diwajibkan atau diizinkan undang-undang.",
            "Bila Anda meminta penghapusan data, kami akan menghapus atau menganonimkan data tersebut, kecuali data yang masih wajib kami simpan berdasarkan hukum. Kami melindungi data selama pengiriman dengan TLS (HTTPS), menyimpan kredensial kata sandi sebagai hash, membatasi akses berdasarkan peran, dan mengelola sesi login secara aman. Tidak ada layanan yang dapat menjamin keamanan mutlak, tetapi kami memperbarui pengamanan seiring perubahan risiko.",
          ],
        },
        {
          title: "Hak Anda atas data pribadi",
          paragraphs: [
            "Sesuai Undang-Undang Pelindungan Data Pribadi yang berlaku di Indonesia, Anda dapat meminta akses dan salinan data pribadi Anda, meminta pembaruan atau koreksi, menarik persetujuan atas pemrosesan tertentu, serta meminta pembatasan atau penghapusan data, sepanjang hak tersebut berlaku menurut hukum.",
            "Kirim permintaan Anda melalui kontak pada halaman ini. Kami dapat meminta verifikasi identitas secara wajar sebelum memproses permintaan, dan kami akan menanggapinya dalam jangka waktu yang diwajibkan hukum yang berlaku. Bila data pribadi Anda dimasukkan pelanggan ke workspace suatu usaha, permintaan atas data tersebut sebaiknya juga disampaikan kepada pemilik usaha sebagai pengendali data, dan kami akan membantu pemilik usaha menindaklanjutinya.",
          ],
        },
        {
          title: "Pengguna anak dan perubahan kebijakan",
          paragraphs: [
            "Layanan Tampiloka ditujukan untuk pengguna usaha dan anggota tim yang diberi izin. Layanan ini tidak ditujukan kepada anak, dan kami tidak dengan sengaja mengumpulkan data pribadi anak. Bila Anda meyakini data anak masuk ke layanan kami, hubungi kami agar dapat kami tindak.",
            "Kami dapat memperbarui kebijakan ini bila cara kami memproses data berubah. Tanggal pembaruan akan selalu tampil pada halaman ini. Untuk perubahan material, kami akan memberi pemberitahuan yang wajar melalui situs ini atau email akun Anda. Penggunaan layanan yang berkelanjutan setelah perubahan berlaku berarti Anda menerima kebijakan yang diperbarui.",
          ],
        },
      ],
    },
    terms: {
      metadata: {
        title: "Ketentuan Layanan",
        description: "Ketentuan penggunaan situs tampiloka.site dan layanan workspace Tampiloka, termasuk akun dan login Google, data usaha, biaya, ketersediaan, serta hukum yang berlaku.",
      },
      title: "Ketentuan Layanan",
      intro: "Ketentuan ini mengatur penggunaan Anda atas situs Tampiloka dan layanan workspace kami. Dengan membuat akun atau memakai layanan, Anda menyetujui ketentuan ini.",
      lastUpdatedLabel: "Terakhir diperbarui",
      lastUpdated: "6 Desember 2026",
      contactTitle: "Hubungi kami",
      contactLead: "Untuk pertanyaan tentang ketentuan ini, kirim email ke",
      sections: [
        {
          title: "Persetujuan dan kewenangan",
          paragraphs: [
            "Anda harus berusia dewasa dan berwenang secara hukum untuk menyetujui ketentuan ini. Bila Anda memakai layanan untuk suatu usaha atau organisasi, Anda menyatakan berwenang bertindak atas nama usaha atau organisasi tersebut, dan ketentuan ini berlaku untuk penggunaan tersebut. Bila Anda tidak setuju dengan ketentuan ini, jangan buat akun atau pakai layanan kami.",
          ],
        },
        {
          title: "Layanan Tampiloka",
          paragraphs: [
            "Tampiloka menyediakan situs tampiloka.site dan layanan workspace untuk usaha, termasuk fitur untuk mengelola katalog, stok, pesanan, point-of-sale (POS), formulir, dan data operasional lain yang Anda masukkan. Fitur layanan aktif Anda ditentukan oleh paket atau kesepakatan yang berlaku untuk workspace Anda.",
            "Template dan demo yang tampil di situs adalah contoh tampilan dan alur. Fitur akhir, cakupan, dan hasil pekerjaan yang Anda pesan mengikuti kebutuhan dan kesepakatan yang disepakati bersama sebelum pengerjaan.",
          ],
        },
        {
          title: "Akun, login Google, dan anggota workspace",
          paragraphs: [
            "Anda bertanggung jawab memberikan alamat email yang benar, menjaga kerahasiaan kata sandi, dan memastikan setiap aktivitas melalui akun atau workspace Anda adalah sah. Segera beri tahu kami bila Anda menduga kredensial Anda telah disalahgunakan.",
            "Bila Anda masuk dengan Google, Anda juga tunduk pada ketentuan Google yang berlaku untuk akun tersebut. Pemilik atau admin workspace bertanggung jawab atas anggota yang diundang ke workspace-nya, termasuk peran dan izin akses yang diberikan kepada mereka.",
          ],
        },
        {
          title: "Data dan konten Anda",
          paragraphs: [
            "Anda bertanggung jawab atas data dan konten yang Anda masukkan atau hasilkan melalui layanan, termasuk katalog, harga, catatan transaksi, formulir, dan data pelanggan. Pastikan Anda memiliki hak untuk memuat data tersebut dan bahwa pemasukannya tidak melanggar hukum atau hak pihak lain.",
            "Konten Anda tetap milik Anda. Anda memberi kami izin yang diperlukan untuk menyimpan, memproses, dan menampilkannya hanya sejauh diperlukan untuk menjalankan layanan untuk Anda. Bila Anda memasukkan data pribadi pelanggan atau pihak ketiga, Anda bertanggung jawab sebagai pengendali data atas data tersebut; kami memprosesnya atas instruksi Anda sesuai Kebijakan Privasi kami.",
          ],
        },
        {
          title: "Penggunaan yang dapat diterima",
          paragraphs: [
            "Anda tidak boleh memakai layanan untuk tujuan melawan hukum atau merugikan pihak lain. Secara khusus, Anda tidak boleh:",
          ],
          bullets: [
            "mengakses akun, workspace, atau sistem yang bukan milik Anda tanpa izin;",
            "mengganggu, membebani secara berlebihan, atau mencoba melumpuhkan layanan dan infrastrukturnya;",
            "mengunggah atau menyebarkan malware, spam, atau konten yang menipu;",
            "melewati atau menghilangkan pengamanan layanan, kecuali sepanjang diizinkan undang-undang; atau",
            "menyalahgunakan fitur formulir, pesanan, atau POS untuk penipuan, pelanggaran privasi, atau aktivitas lain yang melanggar hukum.",
          ],
        },
        {
          title: "Biaya dan pembayaran",
          paragraphs: [
            "Fitur berbayar dikenai biaya sesuai paket, estimasi, atau kesepakatan yang disepakati sebelum aktivasi. Estimasi harga di situs bersifat awal dan menjadi final setelah cakupan disepakati. Pajak, biaya transaksi pihak ketiga, domain, dan biaya di luar cakupan yang disebutkan terpisah dari biaya layanan, kecuali dinyatakan lain secara tertulis.",
            "Biaya berlangganan dibayar di muka untuk periode yang dipilih, kecuali kesepakatan Anda menyatakan lain. Layanan berbayar dapat kami tangguhkan bila pembayaran terlewat atau tidak terselesaikan, setelah pemberitahuan yang wajar sesuai kesepakatan yang berlaku.",
          ],
        },
        {
          title: "Ketersediaan dan perubahan layanan",
          paragraphs: [
            "Kami berupaya menjaga layanan tetap tersedia dan aman, tetapi kami tidak menjamin layanan selalu tanpa gangguan atau selalu bebas dari kesalahan. Pemeliharaan terjadwal, perbaikan, keadaan darurat, atau kewajiban hukum dapat membuat sebagian atau seluruh layanan tidak tersedia untuk sementara.",
            "Kami dapat menambah, mengubah, atau menghentikan fitur dari waktu ke waktu. Bila perubahan tersebut material bagi workspace berbayar Anda, kami akan berupaya memberi pemberitahuan yang wajar sebelum perubahan berlaku.",
          ],
        },
        {
          title: "Kekayaan intelektual",
          paragraphs: [
            "Perangkat lunak, desain antarmuka, merek, dan materi Tampiloka dilindungi oleh hukum kekayaan intelektual dan tetap milik Tampiloka atau pemberi lisensinya. Ketentuan ini tidak memberi Anda hak atas merek atau perangkat lunak Tampiloka di luar izin terbatas untuk memakai layanan sebagaimana dimaksud.",
            "Saran atau masukan yang Anda berikan tentang layanan boleh kami gunakan untuk meningkatkan layanan tanpa kewajiban tambahan kepada Anda, sepanjang masukan tersebut tidak memuat data pribadi yang Anda maksudkan tetap rahasia.",
          ],
        },
        {
          title: "Penangguhan dan pengakhiran",
          paragraphs: [
            "Anda dapat berhenti memakai layanan dan meminta penutupan akun atau penghapusan data sesuai Kebijakan Privasi kami, dengan tunduk pada kewajiban hukum atas catatan tertentu. Kami dapat menangguhkan atau mengakhiri akses bila Anda melanggar ketentuan ini, memakai layanan secara melawan hukum, atau bila diperlukan untuk menjaga keamanan dan kepatuhan hukum.",
            "Pengakhiran tidak memengaruhi kewajiban yang telah terutang sebelum pengakhiran, dan ketentuan yang menurut sifatnya tetap berlaku setelah pengakhiran akan tetap berlaku, misalnya kekayaan intelektual, penafian tanggung jawab, dan hukum yang berlaku.",
          ],
        },
        {
          title: "Penafian dan batas tanggung jawab",
          paragraphs: [
            "Sejauh diizinkan hukum yang berlaku, layanan disediakan “sebagaimana adanya” dan “sebagaimana tersedia”, tanpa jaminan tersurat maupun tersirat, termasuk jaminan kesesuaian untuk tujuan tertentu. Anda bertanggung jawab memeriksa keakuratan data operasional yang Anda masukkan, termasuk harga, stok, dan catatan transaksi.",
            "Sejauh diizinkan hukum, Tampiloka tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau konsekuensial, termasuk kehilangan keuntungan atau data. Tanggung jawab total Tampiloka atas kerugian langsung yang timbul dari layanan terkait dibatasi hingga jumlah yang Anda bayar kepada Tampiloka untuk layanan tersebut selama 12 bulan sebelum peristiwa yang menimbulkan klaim. Batasan ini tidak berlaku untuk tanggung jawab yang menurut hukum tidak dapat dibatasi atau dikecualikan.",
          ],
        },
        {
          title: "Hukum yang berlaku dan penyelesaian sengketa",
          paragraphs: [
            "Ketentuan ini tunduk pada hukum Republik Indonesia. Para pihak akan terlebih dahulu menyelesaikan perselisihan secara musyawarah dengan itikad baik. Bila musyawarah tidak mencapai penyelesaian, perselisihan diselesaikan melalui pengadilan yang berwenang di Indonesia, tanpa mengurangi hak Anda menurut undang-undang perlindungan konsumen yang berlaku.",
          ],
        },
        {
          title: "Perubahan ketentuan ini",
          paragraphs: [
            "Kami dapat memperbarui ketentuan ini dari waktu ke waktu. Versi yang berlaku beserta tanggal pembaruannya akan selalu tampil pada halaman ini. Untuk perubahan material, kami akan memberi pemberitahuan yang wajar melalui situs ini atau email akun Anda. Penggunaan layanan yang berkelanjutan setelah perubahan berlaku berarti Anda menerima ketentuan yang diperbarui.",
            "Kebijakan Privasi kami merupakan bagian dari ketentuan ini. Bila terjadi pertentangan antara ketentuan ini dan Kebijakan Privasi khusus mengenai data pribadi, Kebijakan Privasi yang berlaku untuk data tersebut.",
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      metadata: {
        title: "Privacy Policy",
        description: "Learn what data Tampiloka collects from email and password accounts, Google sign-in with minimal scopes, workspaces and POS operations, and how we protect, share, and delete that data.",
      },
      title: "Privacy Policy",
      intro: "This policy explains what personal data we collect when you use Tampiloka, why that data is needed, and the choices you have over it.",
      lastUpdatedLabel: "Last updated",
      lastUpdated: "December 6, 2026",
      contactTitle: "Contact us",
      contactLead: "For questions about this policy, or to request access to, correction of, or deletion of your personal data, email",
      sections: [
        {
          title: "Who we are and scope of this policy",
          paragraphs: [
            "Tampiloka is an independent web studio that provides the tampiloka.site website and workspace services for businesses, including operational features such as catalogs, inventory, orders, and point-of-sale (POS). This policy applies to this site and to workspace services that use a Tampiloka account.",
            "If you use a workspace for your business, you decide what operational data is entered into it. Data in your workspace is processed only to provide those features to you and to the workspace members you authorize.",
          ],
        },
        {
          title: "Data we collect",
          paragraphs: [
            "The data we collect depends on the features you use:",
          ],
          bullets: [
            "Account data. Your name, email address, and password when you sign in with email and password. Passwords are processed by the authentication system as a hash and are not shown back to us.",
            "Google sign-in data. When you choose to sign in with Google, we receive your Google account identifier, email address, and — when available — your name and profile photo, under the scopes you approve.",
            "Workspace and business operational data. Data that you or your workspace members create and enter, such as your business profile, product catalog, inventory, POS transactions and orders, forms and their responses, workspace settings, and customer data only to the extent you enter it.",
            "Communication data. The contents of messages you send us by email, WhatsApp, or a contact form.",
            "Technical data. IP addresses, browser and device information, access times, and technical logs needed to run and secure the service.",
          ],
        },
        {
          title: "How we use your data",
          paragraphs: [
            "We use personal data to create and secure your account, provide workspace and business-operations features, provide support, send important service notices, prevent misuse, and maintain and improve the reliability of the service.",
            "We do not sell your personal data to anyone. We also do not use your workspace or business operational data for targeted advertising.",
          ],
        },
        {
          title: "Signing in with Google",
          paragraphs: [
            "Google sign-in is optional. You can still sign in with email and password where that feature is available for your account. If you choose Google sign-in, we request only the following scopes. We do not request access to Gmail, Drive, Calendar, or any other Google service. Google's processing of data when you sign in is governed by Google's policies:",
          ],
          bullets: [
            "openid — verifies your identity when you sign in.",
            "email — identifies the email address connected to your account and uses it as your account identity.",
            "profile — displays your name and profile photo on your Tampiloka account.",
          ],
        },
        {
          title: "Cookies and browser storage",
          paragraphs: [
            "We use session cookies to keep you signed in and to protect your session. These cookies are necessary for sign-in and account features to work, so you cannot disable them while using features that require sign-in.",
            "Some features may also store data in your browser, such as your language choice, a cache of public template listings, or a temporary backup while you edit a form. That data stays on your device and can be cleared in your browser settings. This site does not set third-party advertising cookies for cross-site tracking.",
          ],
        },
        {
          title: "Sharing of data",
          paragraphs: [
            "We share personal data only when necessary to operate the service — for example with hosting, database, and authentication providers, including Google for Google sign-in, that process data on our behalf and are bound to protect it.",
            "Workspace data is separated per workspace and is accessible only to members you authorize. Access by the Tampiloka team is limited to operating, supporting, and securing the service. We may disclose data where required by law, to protect the rights and safety of users, or with your consent.",
          ],
        },
        {
          title: "Retention and security",
          paragraphs: [
            "We retain personal data while your account or workspace is active and for as long as it is needed for the purposes in this policy. Records we must keep by law — for example transaction records for tax and accounting purposes — may be retained for the period required or permitted by law.",
            "When you request deletion, we will delete or anonymize that data, except data we must still retain by law. We protect data in transit with TLS (HTTPS), store password credentials as hashes, limit access by role, and manage sign-in sessions securely. No service can guarantee absolute security, but we update our safeguards as risks change.",
          ],
        },
        {
          title: "Your rights over your personal data",
          paragraphs: [
            "Under Indonesia's Personal Data Protection Law, you may request access to and a copy of your personal data, request its correction, withdraw consent for specific processing, and request restriction or deletion, where those rights apply under law.",
            "Send your request through the contact below. We may reasonably verify your identity before processing a request, and we will respond within the period required by applicable law. If your personal data was entered by a customer into a business workspace, please also contact that business as the data controller, and we will help the business follow up.",
          ],
        },
        {
          title: "Child users and changes to this policy",
          paragraphs: [
            "Tampiloka is intended for business users and authorized team members. It is not directed at children, and we do not knowingly collect children's personal data. If you believe a child's data has reached our service, contact us so we can act on it.",
            "We may update this policy when how we process data changes. The update date will always appear on this page. For material changes, we will give reasonable notice on this site or by email to your account. Continued use after a change takes effect means you accept the updated policy.",
          ],
        },
      ],
    },
    terms: {
      metadata: {
        title: "Terms of Service",
        description: "The terms governing your use of tampiloka.site and Tampiloka workspace services, including accounts and Google sign-in, business data, fees, availability, and applicable law.",
      },
      title: "Terms of Service",
      intro: "These terms govern your use of the Tampiloka site and our workspace services. By creating an account or using the service, you agree to these terms.",
      lastUpdatedLabel: "Last updated",
      lastUpdated: "December 6, 2026",
      contactTitle: "Contact us",
      contactLead: "For questions about these terms, email",
      sections: [
        {
          title: "Agreement and authority",
          paragraphs: [
            "You must be legally old enough and authorized to agree to these terms. If you use the service for a business or organization, you represent that you are authorized to act for that business or organization, and these terms apply to that use. If you do not agree to these terms, do not create an account or use our service.",
          ],
        },
        {
          title: "The Tampiloka service",
          paragraphs: [
            "Tampiloka provides the tampiloka.site website and workspace services for businesses, including features to manage catalogs, inventory, orders, point-of-sale (POS), forms, and other operational data you enter. The active features for your workspace are determined by the plan or agreement that applies to it.",
            "Templates and demos shown on this site are examples of layout and flow. Final features, scope, and deliverables you order follow the needs and agreement settled before the work begins.",
          ],
        },
        {
          title: "Accounts, Google sign-in, and workspace members",
          paragraphs: [
            "You are responsible for providing a correct email address, keeping your password confidential, and ensuring that activity through your account or workspace is legitimate. Tell us promptly if you suspect your credentials have been misused.",
            "If you sign in with Google, Google's terms for that account also apply to you. A workspace owner or admin is responsible for the members invited to that workspace, including the roles and access permissions given to them.",
          ],
        },
        {
          title: "Your data and content",
          paragraphs: [
            "You are responsible for the data and content you enter or produce through the service, including catalogs, prices, transaction records, forms, and customer data. Make sure you have the right to upload that data and that doing so does not violate the law or anyone else's rights.",
            "Your content remains yours. You grant us the permission needed to store, process, and display it only as necessary to operate the service for you. If you enter personal data of customers or other individuals, you are responsible for that data as its controller; we process it on your instructions under our Privacy Policy.",
          ],
        },
        {
          title: "Acceptable use",
          paragraphs: [
            "You must not use the service for unlawful purposes or in a way that harms others. In particular, you must not:",
          ],
          bullets: [
            "access an account, workspace, or system that is not yours without permission;",
            "disrupt, overload, or attempt to disable the service or its infrastructure;",
            "upload or distribute malware, spam, or deceptive content;",
            "bypass or disable service safeguards, except as permitted by law; or",
            "misuse form, order, or POS features for fraud, privacy violations, or other unlawful activity.",
          ],
        },
        {
          title: "Fees and payment",
          paragraphs: [
            "Paid features are charged under the plan, estimate, or agreement settled before activation. Prices estimated on this site are preliminary and become final once scope is agreed. Taxes, third-party transaction fees, domains, and costs outside the stated scope are separate from service fees unless stated otherwise in writing.",
            "Subscription fees are paid in advance for the chosen period unless your agreement states otherwise. Paid services may be suspended if payment is overdue or unresolved, after reasonable notice under the applicable agreement.",
          ],
        },
        {
          title: "Availability and changes to the service",
          paragraphs: [
            "We work to keep the service available and secure, but we do not guarantee that it will always be uninterrupted or error-free. Scheduled maintenance, repairs, emergencies, or legal obligations may make part or all of the service temporarily unavailable.",
            "We may add, change, or discontinue features from time to time. Where a change is material to your paid workspace, we will make reasonable efforts to give notice before it takes effect.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "Tampiloka's software, interface design, marks, and materials are protected by intellectual-property law and remain owned by Tampiloka or its licensors. These terms grant you no rights in Tampiloka's marks or software beyond the limited permission to use the service as intended.",
            "Suggestions or feedback you give about the service may be used by us to improve the service without additional obligation to you, provided the feedback does not contain personal data you intended to keep confidential.",
          ],
        },
        {
          title: "Suspension and termination",
          paragraphs: [
            "You may stop using the service and request account closure or data deletion under our Privacy Policy, subject to legal duties over specific records. We may suspend or terminate access if you breach these terms, use the service unlawfully, or where needed to protect security and legal compliance.",
            "Termination does not affect obligations already accrued before termination, and provisions that by nature survive termination — such as intellectual property, disclaimers of liability, and applicable law — remain in effect.",
          ],
        },
        {
          title: "Disclaimers and limits of liability",
          paragraphs: [
            "To the extent permitted by applicable law, the service is provided “as is” and “as available”, without express or implied warranties, including warranties of fitness for a particular purpose. You are responsible for checking the accuracy of operational data you enter, including prices, inventory, and transaction records.",
            "To the extent permitted by law, Tampiloka is not liable for indirect, incidental, or consequential losses, including lost profits or data. Tampiloka's total liability for direct losses arising from the related service is limited to the amounts you paid Tampiloka for that service during the 12 months before the event giving rise to the claim. This limit does not apply to liability that cannot be limited or excluded by law.",
          ],
        },
        {
          title: "Applicable law and dispute resolution",
          paragraphs: [
            "These terms are governed by the laws of the Republic of Indonesia. The parties will first try to resolve disputes in good faith through deliberation. If deliberation does not resolve a dispute, it will be resolved through a competent court in Indonesia, without reducing your rights under applicable consumer-protection law.",
          ],
        },
        {
          title: "Changes to these terms",
          paragraphs: [
            "We may update these terms from time to time. The current version and its update date will always appear on this page. For material changes, we will give reasonable notice on this site or by email to your account. Continued use after a change takes effect means you accept the updated terms.",
            "Our Privacy Policy forms part of these terms. If these terms conflict with the Privacy Policy on a specific personal-data matter, the Privacy Policy governs that data.",
          ],
        },
      ],
    },
  },
};

export function getLegalCopy(locale: Locale): LegalCopy {
  return LEGAL_COPY[locale];
}
