import Prayer from "./component/prayer";
import React, { useEffect, useState } from "react";


function App() {

  const [prayerTimes, setPrayerTimes] = useState({});
  const [dateTime, setDateTime] = useState("");
  const [city, setCity] = useState("Cairo"); 

  // cities list
  const cities = [
    { name: "القاهره" , value: "Cairo" },
    { name: "الاسكندريه" , value: "Alexandria" },
    { name: "الجيزه" , value: "Giza" },
    { name: "المنصوره" , value: "Mansoura" },
    { name: "السويس" , value: "Suez" },
    { name: "الشرقيه" , value: "Sharqia" },
    { name: "الغربيه" , value: "Gharbia" },
  ];

  console.log(city);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=EG&method=5`);
        const result = await response.json();

        setPrayerTimes(result.data.timings);
        setDateTime(result.data.date.gregorian.date);

        console.log(result.data.date.gregorian.date);

      } catch (error) {
        console.error('Error fetching prayer times:', error);
      }
    };

    fetchPrayerTimes();
  }, [city]);

  const formatTime = (time) => {
    if (!time){
      return "00 : 00";
    }
    let [hours, minutes] = time.split(':').map(Number);
   const period = hours >= 12 ? 'PM' : 'AM';
   hours = hours % 12 || 12; // Convert to 12-hour format
   return `${hours}:${minutes < 10 ? '0' + minutes : minutes} ${period}`;
  };

  return (
    <section>
      <div className="container">
        <h1>مواقيت الصلاة</h1>
        <div className="top_sec">
          <div className="city">
            <h3>المدينة</h3>

            <select name="" id="" onChange={(e) => setCity(e.target.value)} value={city}>
              {cities.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.name}
                </option>
              ))}
            </select>

            <h1></h1>
          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>

          </div>
        </div>

          <Prayer name="الفجر" time={formatTime(prayerTimes.Fajr)} />
          <Prayer name="الظهر" time={formatTime(prayerTimes.Dhuhr)} />
          <Prayer name="العصر" time={formatTime(prayerTimes.Asr)} />
          <Prayer name="المغرب" time={formatTime(prayerTimes.Maghrib)} />
          <Prayer name="العشاء" time={formatTime(prayerTimes.Isha)} />
      </div>
    </section>
  );
}

export default App;
