import React from 'react';
import './Bride.css'
import bride from'./BRIDE copy 4.png'
import Lfimg from "./Assets/01.png"
import Rtimg from "./Assets/02.png"

const HoroscopeGrid = ({ title }) => {
  return (
    <div className="horoscope-grid">
      {/* 4x4 main grid */}
      <div className="grid-container">
        {[...Array(16)].map((_, i) => {
          const isCenter = [5, 6, 9, 10].includes(i);
          return (
            <div
              key={i}
              className={`grid-box ${isCenter ? "center-space" : ""}`}
            ></div>
          );
        })}
      </div>

      {/* Center Label */}
      <div className="center-label">{title}</div>
    </div>
  );
};

export default function BiodataForm() {
  return (
    <div className="biodata-container">
      {/* Header Section */}
      <div className="header">
        
          
       
        

        <div className="header-image">
          <img className='header-png' src={bride}></img>
        </div>
      </div>




      {/* Form Content */}
      <div className="form-content">
        <div className="form-row">
          <span>பெயர்:......................................................................................</span>
          <span>தேதி:.................................</span>
        </div>

        <div className="form-row">
          <span>பிறந்த தேதி:.....................பிறந்த நேரம்:................பிறந்த ஊர்:................................</span>
        </div>

        <div className="form-row">
          <span>வரனின்படிப்பு :.................................................வேலை:................................................</span>
        </div>

        <div className="form-row">
          <span>நிறுவனம் பெயர் & ஊர்:................................................................................................</span>
        </div>

        <div className="form-row">
          <span>மாதவருமானம்:.......................உயரம் செ.மீ:............எடை:.........நிறம்:..................</span>
        </div>

        <div className="form-row">
          <span>குலதெய்வம்,ஊர்:............................................................................................................</span>
        </div>

        <div className="form-row">
          <span>குலம்:<span className="red-text1">செங்குந்தர் முதலியார்</span>,கூட்டம் :............................................................................</span>
        </div>

        <div className="form-row">
          <span>தந்தைப்பெயர்:.............................................................அலைபேசி:............................</span>
        </div>

        <div className="form-row">
          <span>தந்தையின்பணி:............................................................பூர்வீகம்:...............................</span>
        </div>

        <div className="form-row">
          <span>தாய்பெயர்:...................................................................அலைபேசி:.............................</span>
        </div>

        <div className="form-row">
          <span>தாயின்பணி:.................................................................பூர்வீகம்:.................................</span>
        </div>

        <div className="form-row">
          <span>முகவரி:.............................................................................................................................</span>
        </div>

        <div className="form-row">
          <span>.............................................................................................................................................</span>
        </div>

        <div className="form-row">
          <span>குடும்பவருமானம்/வசதிகள்:.....................................................................................</span>
        </div>

        <div className="form-row">
          <span>உடன்பிறந்தோர்விபரம்:..............................................................................................</span>
        </div>

        <div className="form-row">
          <span>நட்சத்திரம்:............................இராசி:...............................லக்னம்:.............................</span>
        </div>

        <div className="form-row">
          <span className='short'>சுத்தம்:.......ராகு:.......ஆமிடம்,கேது.....ஆமிடம்,செவ்வாய்........ஆமிடம்,பரிகாரசெவ்வாய்</span>
        </div>

        {/* Grids Section */}
        <div className="grids-container">
  <HoroscopeGrid title="இராசி" />
  <HoroscopeGrid title="நவாம்சம்" />
</div>


        {/* Bottom Section */}
        <div className="form-row">
          <span className='short'>திசைஇருப்பு:...............................................................................................................................................</span>
        </div>

        <div className="form-row">
          <span className='short'>இதரகுறிப்புகள்/எதிர்பார்ப்புகள் :........................................................................................................</span>
        </div>

        <div className="form-row">
          <span className='short'>மேலேகண்டவிவரங்கள்அனைத்தும்உண்மைஎன உறுதிகூறுகிறோம்</span>
        </div>

        {/* Footer */}
        <div className="footer-row">
          <span className="purple-text">Mail ID:</span>
          <span className="red-text">Blood Group:</span>
          <span className="maroon-text"><b>பெற்றோர்/காப்பாளர்</b></span>
        </div>
      </div>
    </div>
  );
}