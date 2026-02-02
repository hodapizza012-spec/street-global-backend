const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns'); // استدعاء مكتبة الـ DNS

// --- السطر السحري لحل مشكلة الاتصال في مصر ---
dns.setDefaultResultOrder('ipv4first'); 

const app = express();

// استخدام الرابط المباشر (Long Form) لتجنب الحجب
const MONGO_URI = "mongodb://admin2026:pass12345@cluster0-shard-00-00.qp8uug0.mongodb.net:27017,cluster0-shard-00-01.qp8uug0.mongodb.net:27017,cluster0-shard-00-02.qp8uug0.mongodb.net:27017/StreetGlobal?ssl=true&replicaSet=atlas-qp8uug-shard-0&authSource=admin&retryWrites=true&w=majority";

console.log("⏳ محاولة أخيرة وبالقوة للاتصال بالقاعدة يا محمود...");

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅✅✅ مبروووك يا بطل! السيرفر اتصل أخيراً");
  })
  .catch(err => {
    console.log("❌ لسه فيه حاجة غريبة..");
    console.error("نوع الخطأ الجديد: ", err.message);
  });

app.listen(5000, () => console.log("🚀 السيرفر حي وبيرزق على بورت 5000"));