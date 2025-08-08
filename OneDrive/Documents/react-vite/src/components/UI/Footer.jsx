

import footerContact from "../../api/footerApi.json";
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from "react-router-dom";

export const Footers = () => {
  const footerIcon = {
    MdPlace: <MdPlace size={28} color="#fff" />,
    IoCallSharp: <IoCallSharp size={28} color="#fff" />,
    TbMailPlus: <TbMailPlus size={28} color="#fff" />,
  };

  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footerContact.map((curData, index) => {
          const { icon, title, details } = curData;
          return (
            <div className="footer-contact" key={index}>
              <div className="icon">
                {footerIcon[icon] || <MdPlace size={28} color="#fff" />}
              </div>
              <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
              </div>
            </div>
          );
        })}
      </div>


      <div className="copyright-area">
        <div className="container">
            <div className="grid grid-two-cols">
                <div className="copyright-text">
                    <p>
                        Copyright &copy; 2025, All Right Reserved 
                        <NavLink to="/" target="_blank">
                         - AneetaTechnical
                        </NavLink>
                    </p>

                </div>
                <div className="social-links">
  <ul>
    <li>
      <NavLink to="https://github.com/Aneetaom" target="_blank">Github</NavLink>
    </li>
    <li>
      <NavLink to="https://www.linkedin.com/feed/" target="_blank">Linkedin</NavLink>
    </li>
    <li>
      <NavLink to="https://www.facebook.com/" target="_blank">Facebook</NavLink>
    </li>
  </ul>
</div>
            </div>
        </div>
      </div>
    </footer>

    
  );
};
<br />  
 