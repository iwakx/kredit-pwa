import React, {useState} from 'react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonInput, IonItem, IonLabel, IonButton, IonText, IonCard, IonCardContent
 } from '@ionic/react';

const Home: React.FC = () => {
  const [jumlah, setJumlah] = useState("");
  const [hasil, setHasil] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const hitungBonus = async () => {
    if (!jumlah) return alert("Masukkan jumlah unit!");

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/hitung-bonus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jumlah: parseInt(jumlah) }),
      });
      const data = await res.json();
      setHasil(data);
    } catch (err) {
      alert("Gagal terhubung ke server backend.");
    } finally {
      setLoading(false);
    }
  }
  
return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Kalkulator Bonus Penjualan</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" color="light">
        <IonCard>
          <IonCardContent>
            <IonItem>
              <IonLabel position="floating">Jumlah Barang Terjual</IonLabel>
              <IonInput
                type="number"
                value={jumlah}
                onIonChange={(e) => setJumlah(e.detail.value!)}
              />
            </IonItem>

            <IonButton expand="block" className="ion-margin-top" onClick={hitungBonus}>
              {loading ? "Menghitung..." : "Hitung Bonus"}
            </IonButton>

            {hasil && (
              <div style={{ marginTop: "20px" }}>
                <IonText color="dark">
                  <h3>Bonus per Unit: Rp {hasil.bonusPerUnit.toLocaleString()}</h3>
                  <h2>Total Bonus: Rp {hasil.totalBonus.toLocaleString()}</h2>
                </IonText>
              </div>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};


export default Home;
