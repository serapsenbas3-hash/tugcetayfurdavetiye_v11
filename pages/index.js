import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [page, setPage] = useState(1);

  return (
    <div className="container">
      {page === 1 && (
        <div style={{ 
          backgroundImage: 'url(/ahlar_koprusu.png)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(3px)', 
          height: '100vh',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'black',
            textAlign: 'center'
          }}>
            <h1 style={{ fontSize: '40px', fontWeight: 'bold', fontStyle: 'italic' }}>Tuğçe & Tayfur</h1>
            <p style={{ fontSize: '20px', fontStyle: 'italic' }}>Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.</p>
            <button onClick={() => setPage(2)}>Detaylar için tıklayınız</button>
          </div>
        </div>
      )}

      {page === 2 && (
        <div style={{ backgroundColor: '#ccffcc', height: '100vh', padding: '20px' }}>
          <h2>Düğün Bilgileri</h2>
          <p>Adres: Ezo Davet 33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
          <p>Tarih: 4 Ekim 2025 Cumartesi</p>
          <p>Saat: 19:00</p>
          <p>Nikah: 19:15</p>
          <a href="https://maps.google.com?q=Ezo+Davet+33,Denizköşkler" target="_blank" rel="noopener noreferrer">
            <button className="green">Yol Tarifi</button>
          </a>
          <br/><br/>
          <button onClick={() => setPage(3)}>Katılım Bildir</button>
        </div>
      )}

      {page === 3 && (
        <div style={{ 
          backgroundImage: 'url(/isteme.jpg)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100vh',
          padding: '20px'
        }}>
          <form action="mailto:tt16052025@gmail.com" method="post" encType="text/plain" style={{ position: 'absolute', bottom: '20px', width: '100%' }}>
            <label>Adınız Soyadınız:</label><br/>
            <input type="text" name="name" /><br/>
            <label>Katılımcı Sayısı:</label><br/>
            <input type="number" name="count" /><br/><br/>
            <button type="submit" className="green">Gönder</button>
          </form>
        </div>
      )}
    </div>
  )
}
