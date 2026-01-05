# 📺 MediaTV - Yardım Tutarı Hesaplama

MediaTV'nin canlı yayın yardım kampanyası için, bağışçı isimlerindeki belirli harfleri sayarak bağış tutarını hesaplayan sistem.

## 💝 Kampanya Kuralı

Ahmet Bey, bağışçıların isimlerinde kendi adındaki harflerden (**A, H, M, E, T**) kaç tane geçiyorsa, bunun **1000 katı kadar TL** bağışta bulunacak!

## 🎯 Özellikler

- ✅ İsimlerdeki A, H, M, E, T harflerini sayar
- ✅ Her harf için 1000 TL hesaplar
- ✅ Büyük/küçük harf duyarsız
- ✅ Canlı harf dağılımı grafiği
- ✅ Bağışçı yönetimi
- ✅ Responsive tasarım

## 📊 Hesaplama Örneği
```
Bağışçı: "Ahmet"
Harfler: A(1) + H(1) + M(1) + E(1) + T(1) = 5 harf
Bağış: 5 × 1000 = 5.000 TL

Bağışçı: "Mehmet Demir"
Harfler: M(2) + E(3) + H(1) + T(1) = 7 harf
Bağış: 7 × 1000 = 7.000 TL
```

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/KULLANICI_ADINIZ/yardim-tutari-hesaplama-0104.git
```

2. Proje klasörüne gidin:
```bash
cd yardim-tutari-hesaplama-0104
```

3. `index.html` dosyasını tarayıcınızda açın

## 💻 Kullanım

### Tarayıcıda:
1. Bağışçı ismini girin
2. "Ekle" butonuna tıklayın
3. Veya "🎲 10 Örnek Bağışçı Ekle" ile test edin
4. Toplam tutarı görün!

### Node.js'te (Fonksiyon Olarak):
```javascript
const tutarHesapla = require('./script.js');

const bagiscilar = ['Ahmet Yılmaz', 'Mehmet Demir', 'Ayşe Kaya'];
const toplamTutar = tutarHesapla(bagiscilar);

console.log('Toplam Bağış:', toplamTutar, 'TL');
```

## 📁 Proje Yapısı
```
yardim-tutari-hesaplama/
├── index.html      # Ana HTML dosyası
├── script.js       # JavaScript hesaplama mantığı
├── style.css       # Stil dosyası
├── README.md       # Proje dokümantasyonu
├── .gitignore      # Git ignore dosyası
└── LICENSE         # Lisans dosyası
```

## 🔧 Fonksiyon Kullanımı

### `tutarHesapla(donorList)`

**Parametreler:**
- `donorList` (string[]): Bağışçı isimleri listesi

**Dönüş Değeri:**
- (number): Toplam bağış tutarı (TL)

**Örnekler:**
```javascript

tutarHesapla(['Ahmet']);

tutarHesapla(['Ahmet', 'Mehmet', 'Ayşe']);

tutarHesapla([]);
```

## 📊 Harf Değerleri

| Harf | Değer |
|------|-------|
| A    | 1000 TL |
| H    | 1000 TL |
| M    | 1000 TL |
| E    | 1000 TL |
| T    | 1000 TL |

## 🎨 Ekran Görüntüleri

### Ana Ekran
- Toplam bağış tutarı
- Bağışçı sayısı
- Harf dağılımı
- Harf grafiği
- Bağışçı listesi

## 🧪 Test Senaryoları

### Senaryo 1: Tek Bağışçı
```javascript
tutarHesapla(['Ahmet Bey']);
```

### Senaryo 2: Birden Fazla Bağışçı
```javascript
tutarHesapla(['Ahmet', 'Mehmet', 'Hatice']);
```

### Senaryo 3: Harf Yok
```javascript
tutarHesapla(['Ali Veli']);
```

## 🐛 Hata Ayıklama

**Boş liste:**
```javascript
tutarHesapla([]);
```

**Null/Undefined:**
```javascript
tutarHesapla(null);
```

**Büyük/Küçük Harf:**
```javascript
tutarHesapla(['AHMET', 'ahmet']);
```

## 🤝 Katkıda Bulunma

1. Bu depoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**İsminiz**
- GitHub: [@kullanici-adiniz](https://github.com/kullanici-adiniz)

## 🌟 Teşekkürler

Bu projeyi beğendiyseniz ⭐ vermeyi unutmayın!

---

**Not:** Bu proje MediaTV için geliştirilmiştir.

###5 gitignore
# Node modules
node_modules/

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log

# Test files
test/
*.test.js

###6 LICENSE

MIT License

Copyright (c) 2025 İsminiz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.