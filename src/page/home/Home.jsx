import "./Home.css";
import Card from "../../components/card/card";
import {
  FaUserAlt,
  FaUsers,
  FaTrophy,
} from "react-icons/fa";

import {
  MdAccountBalanceWallet,
  MdSupportAgent,
} from "react-icons/md";


export default function Home() {

  const features = [

    {
      icon: <MdAccountBalanceWallet />,
      title: "1 Platform",
      subtitle: "For All Investments",
    },

    {
      icon: <FaUsers />,
      title: "Trusted by 40L+",
      subtitle: "Customers",
    },

    {
      icon: <FaUsers />,
      title: "Industry Leaders",
      subtitle: "Since 37+ Years",
    },

    {
      icon: <FaTrophy />,
      title: "Award-winning",
      subtitle: "Research",
    },

    {
      icon: <MdSupportAgent />,
      title: "Dedicated",
      subtitle: "Personal Advisors",
    },

  ];

  return (

    <>
    
      <section className="heroSection">

        <div className="heroContainer">

          <div className="heroContent">

            {/* HEADING */}

            <h1>
            
               Think Ivestment
              </h1>

              <h2>
              Think Investment Bazaar24
              </h2>

            {/* FEATURES */}

            <div className="heroFeatures">

              {features.map((item, index) => (

                <div
                  className="featureCard"
                  key={index}
                >

                  <div className="featureIcon">
                    {item.icon}
                  </div>

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.subtitle}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* FORM */}

            <div className="heroForm">

              <div className="inputBox">

                <FaUserAlt className="inputIcon" />

                <input
                  type="text"
                  placeholder="Enter your name"
                />

              </div>

              <div className="inputBox">

                <span className="countryCode">
                  +91
                </span>

                <input
                  type="text"
                  placeholder="Enter mobile number"
                />

              </div>

              <a
                href="/"
                className="tcLink"
              >
                T&C
              </a>

              <button>
                Open Demat Account
              </button>

            </div>

          </div>

        </div>

      </section>

      <Card/>

    </>

  );
}