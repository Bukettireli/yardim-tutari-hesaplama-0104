function tutarHesapla(donorList) {
   
    if (!donorList || donorList.length === 0) {
      return 0;
    }
  
    const targetLetters = ['a', 'h', 'm', 'e', 't'];
    let letterCount = 0;
  
    
    for (const name of donorList) {
      const lowerCaseName = name.toLowerCase();
   
      for (const char of lowerCaseName) {
        if (targetLetters.includes(char)) {
          letterCount++;
        }
      }
    }
  
 
    return letterCount * 1000;
  }
  
 
  
  let bagiscilar = [];
  let harfDetaylari = {
    'a': 0,
    'h': 0,
    'm': 0,
    'e': 0,
    't': 0
  };
  
  function bagisciEkle() {
    const input = document.getElementById('bagisci-input');
    const isim = input.value.trim();
    
    if (isim === '') {
      alert('Lütfen bir isim girin!');
      return;
    }
    
    bagiscilar.push(isim);
    input.value = '';
    
    bagisciListesiniGuncelle();
    tutariHesapla();
  }
  
  function bagisciListesiniGuncelle() {
    const liste = document.getElementById('bagisci-listesi');
    liste.innerHTML = '';
    
    bagiscilar.forEach((isim, index) => {
      const harfler = harfleriSay(isim);
      const tutar = harfler * 1000;
      
      const item = document.createElement('div');
      item.className = 'bagisci-item';
      item.innerHTML = `
        <div class="bagisci-info">
          <span class="bagisci-isim">${isim}</span>
          <span class="bagisci-detay">${harfler} harf × 1000 TL = ${tutar.toLocaleString('tr-TR')} TL</span>
        </div>
        <button onclick="bagisciSil(${index})" class="sil-btn">❌</button>
      `;
      liste.appendChild(item);
    });
    
    document.getElementById('toplam-bagisci').textContent = bagiscilar.length;
  }
  
  function harfleriSay(isim) {
    const targetLetters = ['a', 'h', 'm', 'e', 't'];
    const lowerCaseName = isim.toLowerCase();
    let count = 0;
    
    for (const char of lowerCaseName) {
      if (targetLetters.includes(char)) {
        count++;
      }
    }
    
    return count;
  }
  
  function bagisciSil(index) {
    bagiscilar.splice(index, 1);
    bagisciListesiniGuncelle();
    tutariHesapla();
  }
  
  function tutariHesapla() {
    const toplamTutar = tutarHesapla(bagiscilar);
    
 
    harfDetaylari = {
      'a': 0,
      'h': 0,
      'm': 0,
      'e': 0,
      't': 0
    };
    
    bagiscilar.forEach(isim => {
      const lowerCase = isim.toLowerCase();
      for (const char of lowerCase) {
        if (harfDetaylari.hasOwnProperty(char)) {
          harfDetaylari[char]++;
        }
      }
    });
    
   
    document.getElementById('toplam-tutar').textContent = 
      toplamTutar.toLocaleString('tr-TR');
    
    
    document.getElementById('harf-a').textContent = harfDetaylari['a'];
    document.getElementById('harf-h').textContent = harfDetaylari['h'];
    document.getElementById('harf-m').textContent = harfDetaylari['m'];
    document.getElementById('harf-e').textContent = harfDetaylari['e'];
    document.getElementById('harf-t').textContent = harfDetaylari['t'];
    
    const toplamHarf = Object.values(harfDetaylari).reduce((a, b) => a + b, 0);
    document.getElementById('toplam-harf').textContent = toplamHarf;
    
    
    grafikGuncelle();
  }
  
  function grafikGuncelle() {
    const harfler = ['A', 'H', 'M', 'E', 'T'];
    const renkler = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffa07a', '#98d8c8'];
    
    harfler.forEach((harf, index) => {
      const sayiSpan = document.getElementById(`bar-${harf.toLowerCase()}`);
      const bar = sayiSpan.parentElement;
      const sayi = harfDetaylari[harf.toLowerCase()];
      const toplamHarf = Object.values(harfDetaylari).reduce((a, b) => a + b, 0);
      const yuzde = toplamHarf > 0 ? (sayi / toplamHarf * 100) : 0;
      
      sayiSpan.textContent = sayi;
      bar.style.width = yuzde + '%';
      bar.style.backgroundColor = renkler[index];
    });
  }
  
  function sifirla() {
    bagiscilar = [];
    harfDetaylari = {
      'a': 0,
      'h': 0,
      'm': 0,
      'e': 0,
      't': 0
    };
    
    bagisciListesiniGuncelle();
    tutariHesapla();
    document.getElementById('bagisci-input').value = '';
  }
  
  
  
 
  document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('bagisci-input');
    if (input) {
      input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          bagisciEkle();
        }
      });
    }
    

    tutariHesapla();
  });
  
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = tutarHesapla;
  }