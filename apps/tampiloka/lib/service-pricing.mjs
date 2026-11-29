// Published prices from the November 2026 pricing brief, in thousands of rupiah.
// Plan positions: ID/EN name, ID/EN description, promo setup/monthly, normal setup/monthly, optional six-month invoice.
// A null normal monthly price means the brief does not provide that price.
export const families = [
 {id:'cafe', name:['Kafe dan restoran','Cafes and restaurants'], scope:['Satu outlet. Pengisian awal 20 menu untuk Pesanan staf, 50 menu untuk paket lain. Stok bahan berbasis resep tidak termasuk.','One outlet. Initial entry of 20 menu items for Staff orders, 50 for other plans. Recipe-based ingredient inventory is excluded.'], plans:[
 ['Catat','Record','Staf memasukkan pesanan, lalu dapur langsung melihat apa yang perlu disiapkan.','Staff enter orders, and the kitchen sees what to prepare.',499,69,799,109],
 ['Pesan QR','QR orders','Pelanggan memindai kode di meja dan memesan sendiri. Pesanan langsung masuk ke dapur.','Customers scan a code at their table and order. Orders go straight to the kitchen.',899,99,1490,159],
 ['Operasional','Operations','Terima pesanan, catat pembayaran, dan lihat penjualan harian dalam satu aplikasi.','Take orders, record payments, and see daily sales in one app.',1390,129,2290,199],
 ['Lengkap','Complete','Lengkapi layanan dengan website, promo pelanggan, dan pembayaran online.','Add a website, customer promotions, and online payments.',1790,149,2990,249]]},
 {id:'commerce',name:['Toko dan brand lokal','Stores and local brands'],scope:['Satu toko, 100 produk dan 500 varian; pengisian awal 30 produk. Ongkir dan resi manual; integrasi kurir dan marketplace terpisah.','One store, 100 products and 500 variants; initial entry of 30 products. Shipping and tracking are manual; courier and marketplace integrations are separate.'],plans:[
 ['Katalog','Catalog','Tampilkan produk dan harga agar pelanggan mudah memilih.','Show products and prices so customers can choose.',799,79,1290,129],['Belanja WhatsApp','WhatsApp shopping','Pelanggan memilih produk, lalu mengirim pesanannya lewat WhatsApp.','Customers choose products and send their order via WhatsApp.',1090,99,1790,159],['Toko','Store','Pelanggan belanja di website; Anda mengelola pesanan dan stok.','Customers shop on your website while you manage orders and stock.',1490,139,2490,219],['Toko Lengkap','Complete store','Terima pembayaran online dan tawarkan kupon serta ulasan produk.','Accept online payments and offer coupons and product reviews.',1890,169,3190,279]]},
 {id:'booking',name:['Booking layanan','Service booking'],scope:['Satu lokasi, lima penyedia dan 30 layanan. Website termasuk. Permintaan lewat WhatsApp tidak mencadangkan jadwal; rekam medis, asuransi, sistem hotel dan pengingat otomatis tidak termasuk.','One location, five providers and 30 services. Website included. WhatsApp requests do not reserve a time; medical records, insurance, hotel systems and automatic reminders are excluded.'],plans:[
 ['Profil layanan','Service profile','Tampilkan layanan, harga, profil staf, dan jam buka.','Show services, prices, staff profiles, and opening hours.',899,79,1490,129],['Janji via WhatsApp','WhatsApp requests','Pelanggan memilih layanan dan mengirim permintaan jadwal lewat WhatsApp.','Customers choose a service and send an appointment request via WhatsApp.',1190,109,1990,179],['Booking','Booking','Pelanggan memilih jadwal yang tersedia; staf mengelola janji dan perubahan jadwal.','Customers choose an available time; staff manage appointments and changes.',1590,149,2590,239],['Booking Lengkap','Complete booking','Terima pembayaran online, periksa tiket QR, dan lihat laporan pembayaran.','Accept online payments, check QR tickets, and see payment reports.',1990,179,3290,299]]},
 {id:'school',name:['Pendidikan dan pusat belajar','Education and learning'],scope:['Satu lembaga dan lokasi. Pendaftaran siswa dan Kelola pembelajaran mencakup 100 siswa aktif dan 10 staf/tutor. Ujian, sertifikat otomatis, penagihan berulang dan penyimpanan video tidak termasuk.','One institution and location. Student enrollment and Manage learning include 100 active students and 10 staff/tutors. Exams, automatic certificates, recurring billing and video storage are excluded.'],plans:[
 ['Profil','Profile','Tampilkan program, jadwal, biaya, dan profil pengajar.','Show programs, schedules, fees, and teacher profiles.',990,89,1690,149],['Konsultasi WhatsApp','WhatsApp consultation','Calon siswa mengirim pertanyaan tentang program lewat WhatsApp.','Prospective students send program questions via WhatsApp.',1390,119,2290,199],['Pendaftaran','Enrollment','Calon siswa mendaftar secara online; staf meninjau pendaftaran dan daftar tunggu.','Prospective students enroll online; staff review applications and waitlists.',1890,159,3190,259],['Operasional Belajar','Learning operations','Kelola pendaftaran, tagihan, materi, dan kehadiran siswa.','Manage enrollment, bills, learning materials, and student attendance.',2490,199,4190,329]]},
 {id:'website',name:['Website informasi','Information website'],scope:['Satu halaman, delapan bagian dan 30 entri awal. Materi dari klien; domain terpisah. Tagihan per 6 bulan atau per tahun.','One page, eight sections and 30 initial entries. Client supplies content; domain is separate. Billed every 6 months or annually.'],plans:[['Website Statis','Static website','Tampilkan profil dan kontak usaha. Kami bantu mengubah isi website.','Show your business profile and contact details. We help update the content.',599,49,990,null,290],['Website Dinamis','Dynamic website','Ubah sendiri foto dan tulisan lewat halaman pengelolaan.','Update photos and text yourself through the management page.',899,79,1490,null,470]]}
];


// Display names and comparison rows follow the same plan order used by the calculator.
const presentation = {
 cafe: {names:[['Pesanan staf','Staff orders'],['Pesan dari meja','Order from table'],['Pesanan & kasir','Orders & cashier'],['Paket lengkap','Complete package']], rows:[
  [['Staf memasukkan pesanan','Staff enter orders'],[1,1,1,1]],[['Pesanan tampil di dapur','Orders appear in the kitchen'],[1,1,1,1]],[['Pelanggan memesan dari meja','Customers order from the table'],[0,1,1,1]],[['Mencatat pembayaran','Record payments'],[0,0,1,1]],[['Melihat laporan penjualan','View sales reports'],[0,0,1,1]],[['Website usaha','Business website'],[0,0,0,1]],[['Pembayaran online','Online payments'],[0,0,0,1]],[['Menu awal','Initial menu items'],['20','50','50','50']]]},
 commerce:{names:[['Katalog produk','Product catalog'],['Pesan lewat WA','Order via WhatsApp'],['Toko online','Online store'],['Toko online lengkap','Complete online store']],rows:[
  [['Menampilkan produk dan harga','Show products and prices'],[1,1,1,1]],[['Mencari produk','Search products'],[1,1,1,1]],[['Mengirim pesanan lewat WhatsApp','Send an order via WhatsApp'],[0,1,1,1]],[['Mengelola pesanan dan stok','Manage orders and stock'],[0,0,1,1]],[['Transfer manual atau bayar di tempat','Manual transfer or cash on delivery'],[0,0,1,1]],[['Pembayaran online','Online payments'],[0,0,0,1]],[['Kupon pelanggan','Customer coupons'],[0,0,0,1]],[['Ulasan produk','Product reviews'],[0,0,0,1]],[['Produk awal','Initial products'],['30','30','30','30']]]},
 booking:{names:[['Profil layanan','Service profile'],['Tanya jadwal','Request an appointment'],['Pilih jadwal','Book an appointment'],['Pemesanan & pembayaran','Booking & payment']],rows:[
  [['Menampilkan layanan dan harga','Show services and prices'],[1,1,1,1]],[['Menampilkan profil staf dan jam buka','Show staff profiles and opening hours'],[1,1,1,1]],[['Permintaan jadwal lewat WhatsApp','Appointment requests via WhatsApp'],[0,1,1,1]],[['Memilih jadwal yang tersedia','Choose an available time'],[0,0,1,1]],[['Mengelola jadwal staf','Manage staff schedules'],[0,0,1,1]],[['Pembayaran online','Online payments'],[0,0,0,1]],[['Tiket QR dan pencatatan kedatangan','QR tickets and check-in'],[0,0,0,1]],[['Layanan','Services'],['30','30','30','30']]]},
 school:{names:[['Profil lembaga','Institution profile'],['Tanya program','Program inquiry'],['Pendaftaran siswa','Student enrollment'],['Kelola pembelajaran','Manage learning']],rows:[
  [['Menampilkan program dan pengajar','Show programs and teachers'],[1,1,1,1]],[['Menampilkan jadwal dan biaya','Show schedules and fees'],[1,1,1,1]],[['Pertanyaan lewat WhatsApp','Questions via WhatsApp'],[0,1,1,1]],[['Pendaftaran siswa online','Online student enrollment'],[0,0,1,1]],[['Meninjau daftar tunggu','Review the waitlist'],[0,0,1,1]],[['Mengelola tagihan','Manage bills'],[0,0,0,1]],[['Menyediakan materi belajar','Provide learning materials'],[0,0,0,1]],[['Mencatat kehadiran siswa','Record student attendance'],[0,0,0,1]],[['Siswa aktif','Active students'],[0,0,'100','100']]]},
 website:{names:[['Website dibantu Tampiloka','Website updated by Tampiloka'],['Website kelola sendiri','Self-managed website']],rows:[
  [['Menampilkan profil dan kontak','Show profile and contact details'],[1,1]],[['Pengaturan dasar mesin pencari','Basic search engine settings'],[1,1]],[['Isi diubah oleh Tampiloka','Content updated by Tampiloka'],[1,0]],[['Ubah isi sendiri','Update content yourself'],[0,1]],[['Bagian halaman','Page sections'],['8','8']]]}
};
for (const family of families) { const view = presentation[family.id]; family.plans.forEach((plan,i)=>{plan[0]=view.names[i][0]; plan[1]=view.names[i][1]}); family.rows=view.rows; }


const billingMonths = Object.freeze({ monthly: 1, quarterly: 3, semiannual: 6, annual: 12 });
const familyAliases = Object.freeze({ toko: 'commerce', pendidikan: 'school' });

export function availableBillingCycles(familyIds) {
 const ids = Array.isArray(familyIds) ? familyIds : [familyIds];
 return ids.includes('website') ? ['semiannual', 'annual'] : ['monthly', 'quarterly', 'semiannual', 'annual'];
}

export function normalizeBillingCycle(cycle, familyIds) {
 if (cycle !== undefined && (typeof cycle !== 'string' || !Object.hasOwn(billingMonths, cycle))) throw new RangeError('Invalid billing cycle');
 const available = availableBillingCycles(familyIds);
 const preferred = cycle ?? (available.includes('quarterly') ? 'quarterly' : 'semiannual');
 return available.includes(preferred) ? preferred : 'semiannual';
}

// All amounts returned by the billing helpers are in rupiah. Annual billing charges
// ten monthly rates for twelve months; setup never repeats in the second year.
export function billingTotals(setup, monthly, cycle, semiannualAdjustment = 0) {
 if (typeof cycle !== 'string' || !Object.hasOwn(billingMonths, cycle)) throw new RangeError('Invalid billing cycle');
 if (![setup, monthly, semiannualAdjustment].every(Number.isSafeInteger) || setup < 0 || monthly < 0) throw new RangeError('Invalid billing amount');
 const months = billingMonths[cycle];
 const invoiceAmount = cycle === 'annual' ? monthly * 10 : monthly * months + (cycle === 'semiannual' ? semiannualAdjustment : 0);
 if (invoiceAmount < 0) throw new RangeError('Invalid invoice amount');
 const annualRecurring = invoiceAmount * (12 / months);
 return { setup, monthly, quarterly: monthly * 3, billingCycle: cycle, billingMonths: months, invoiceAmount, annualRecurring, annualSavings: monthly * 12 - annualRecurring, firstYear: setup + annualRecurring, secondYear: annualRecurring };
}

export function serviceBilling(familyId, level, cycle) {
 const canonicalId = Object.hasOwn(familyAliases, familyId) ? familyAliases[familyId] : familyId;
 const family = families.find(item => item.id === canonicalId);
 if (!family || !Number.isInteger(level) || level < 0 || level >= family.plans.length) throw new RangeError('Invalid service package');
 const plan = family.plans[level];
 const billingCycle = normalizeBillingCycle(cycle, canonicalId);
 const adjustment = plan[8] === undefined ? 0 : (plan[8] - 6 * plan[5]) * 1000;
 const result = billingTotals(plan[4] * 1000, plan[5] * 1000, billingCycle, adjustment);
 const normalMonthly = plan[7] === null ? null : plan[7] * 1000;
 return { ...result, normalSetup: plan[6] * 1000, normalMonthly, normalInvoiceAmount: normalMonthly === null ? null : billingTotals(0, normalMonthly, billingCycle).invoiceAmount };
}

// Compatibility for callers with amounts in thousands and no family-specific tariff.
export function totals(setup, monthly) { return billingTotals(setup * 1000, monthly * 1000, 'quarterly'); }
