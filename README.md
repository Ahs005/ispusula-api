# İşPusula API

### Görev ve Proje Yönetim Sistemi

## 1. Proje Hakkında

İşPusula API, görevlerin oluşturulması, listelenmesi, görüntülenmesi, güncellenmesi ve silinmesi amacıyla geliştirilmiş bir RESTful API projesidir.

Proje, Yazılım Mesleki Gelişim Programı Backend Geliştirme Eğitimi kapsamında Node.js ve Express.js kullanılarak geliştirilmiştir.

## 2. Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- Nodemon
- Postman
- Git ve GitHub

## 3. Proje Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID numarasına göre görev görüntüleme
- Mevcut görevleri güncelleme
- Görev silme
- Logger Middleware kullanımı
- JSON formatında veri alışverişi
- Modüler dosya yapısı
- REST API mimarisi

## 4. Proje Dosya Yapısı

- `server.js`: API sunucusunun ana dosyası.
- `routes/taskRoutes.js`: Görev işlemlerine ait API rotaları.
- `middleware/logger.js`: Gelen HTTP isteklerinin kayıt altına alınmasını sağlar.
- `package.json`: Proje bağımlılıkları ve yapılandırmaları.
- `README.md`: Proje açıklaması ve kullanım kılavuzu.

## 5. Kurulum

Projeyi GitHub üzerinden bilgisayarınıza indirin.

`git clone https://github.com/Ahs005/ispusula-api.git`

Proje klasörüne giriş yapın.

`cd ispusula-api`

Gerekli bağımlılıkları yükleyin.

`npm install`

## 6. Projeyi Çalıştırma

Terminal üzerinden aşağıdaki komutu çalıştırın.

`node server.js`

API aşağıdaki adres üzerinden çalışmaktadır:

http://localhost:3000

## 7. API Endpointleri

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| POST | /tasks | Yeni görev oluşturma |
| GET | /tasks | Tüm görevleri listeleme |
| GET | /tasks/:id | ID ile görev görüntüleme |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

## 8. Logger Middleware

Logger Middleware, API'ye gelen HTTP isteklerinin tarihini, HTTP metodunu ve URL bilgisini terminal ekranına yazdırmaktadır. Bu sayede gelen isteklerin takibi kolaylaşmaktadır.

## 9. Test İşlemleri

API'nin CRUD işlemleri Postman kullanılarak test edilmiştir.

- Görev oluşturma (POST)
- Görev listeleme (GET)
- Görev görüntüleme (GET)
- Görev güncelleme (PUT)
- Görev silme (DELETE)

Testler sonucunda görev yönetimi işlemleri başarıyla gerçekleştirilmiştir.

## 10. Veri Saklama

Bu projede görev verileri geçici olarak bellekte tutulmaktadır. Sunucu yeniden başlatıldığında görev verileri sıfırlanmaktadır.

## 11. Projenin Kazanımları

- Backend geliştirme
- RESTful API tasarımı
- CRUD işlemleri
- HTTP metotlarının kullanımı
- Middleware geliştirme
- API test süreçleri
- Modüler kod geliştirme
- Git ve GitHub kullanımı

## 12. Proje Bağlantısı

https://github.com/Ahs005/ispusula-api

## 13. Geliştirici

**Ahsen Değirmenci**

Yazılım Mesleki Gelişim Programı

Backend Geliştirme Projesi – İşPusula API
