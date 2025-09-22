// import React, { useState } from "react";
// import "./Sidebar.css";
// import { assets } from "../../assets/assets";
// const Sidebar = () => {
//     const [extended,setExtended]=useState(false)
//   return (
//     <div className={`sidebar ${extended ? "extended" : ""}`}>
//       <div className="top">
//         <img  onClick={()=>setExtended(prev=!prev)} className="menu" src={assets.menu_icon} alt="" />
//         <div className="new-chat">
//           <img src={assets.plus_icon} alt="" />
//          {extended? <p>New Chat</p>:null}
//         </div>
//         {extended?<div className="recent">
//           <p className="recent-title">Recent</p>
//           <div className="recent-entry">
//             <img src={assets.message_icon} alt="" />
//             <p>What is react</p>
//           </div>
//         </div>:null}
//       </div>
//       <div className="bottom">
//         <div className="bottom-item recent-entry">
//           <img src={assets.question_icon} alt="" />
//           {extended?<p>Help</p>:null}
//         </div>
//         <div className="bottom-item recent-entry">
//           <img src={assets.history_icon} alt="" />
//           {extended?<p>Activity</p>:null}
//         </div>
//         <div className="bottom-item recent-entry">
//           <img src={assets.setting_icon} alt="" />
//           {extended?<p>Setting</p>:null}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
import React, { useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  return (
    <div className={`sidebar ${extended ? "extended" : ""}`}>
      <div className="top">
        {/* Menu icon toggles sidebar */}
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt="menu"
        />

        {/* New Chat button */}
        <div className="new-chat">
          <img src={assets.plus_icon} alt="plus" />
          {extended && <p>New Chat</p>}
        </div>

        {/* Recent section appears only when extended */}
        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            <div className="recent-entry">
              <img src={assets.message_icon} alt="message" />
              <p>What is react</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom section */}
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="help" />
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="history" />
          {extended && <p>Activity</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="settings" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
