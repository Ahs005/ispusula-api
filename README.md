# İşPusula API
### Görev ve Proje Yönetim Sistemi

## 1. Proje Hakkında

İşPusula, görevlerin oluşturulması, listelenmesi, görüntülenmesi, güncellenmesi ve silinmesi işlemlerini gerçekleştirmek amacıyla geliştirilmiş bir REST API projesidir.

Proje, Node.js ve Express.js kullanılarak geliştirilmiştir.

## 2. Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- Postman

## 3. Proje Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID numarasına göre görev görüntüleme
- Mevcut görevleri güncelleme
- Görev silme
- HTTP isteklerini Logger Middleware ile kayıt altına alma

## 4. Kurulum

Projeyi bilgisayarınıza indirdikten sonra terminalde aşağıdaki komutu çalıştırın:

```bash
npm install
```

## 5. Projeyi Çalıştırma

Terminal üzerinden aşağıdaki komutu çalıştırın:

```bash
node server.js
```

API aşağıdaki adres üzerinden çalışır:

`http://localhost:3000`

## 6. API Endpointleri

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| POST | /tasks | Görev oluşturma |
| GET | /tasks | Tüm görevleri listeleme |
| GET | /tasks/:id | Görev görüntüleme |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

## 7. Logger Middleware

Logger Middleware, API'ye gelen isteklerin tarihini, HTTP metodunu ve URL bilgisini terminale yazdırır.

## 8. Test İşlemleri

API'nin CRUD işlemleri Postman kullanılarak test edilmiştir.

Görev oluşturma, listeleme, görüntüleme, güncelleme ve silme işlemleri başarıyla gerçekleştirilmiştir.

## 9. Veri Saklama

Bu projede görevler geçici olarak bellekte tutulmaktadır. Sunucu yeniden başlatıldığında görev verileri sıfırlanır.

## 10. Geliştirici

İşPusula – Görev ve Proje Yönetim Sistemi API
