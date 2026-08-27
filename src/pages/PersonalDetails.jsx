import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { GENDER, INSURANCE } from "../api/flightData";

export default function PersonalDetails({
  trip,
  dptCity,
  arrCity,
  dispatch,
  name,
  dob,
  gender,
  email,
  pNumber,
  nationality,
  insurance,
}) {
  return (
    <main>
      <NavBar />
      <section className="max-inline-[90%] mx-auto">
        <h1 className="text-2xl font-semibold my-7">
          {trip === "Direct"
            ? `To ${arrCity.city}`
            : `${dptCity.city} to ${arrCity.city}`}
        </h1>

        <h2 className="text-2xl font-semibold mbe-1">Pasenger Details</h2>
        <p className="text-[#909290]">Fill out your personal data</p>
        <form>
          <div className=" xl:flex gap-10">
            <div className="my-3">
              <div className="my-3">
                <p className="text-xl font-semibold mbe-3">Email</p>
                <input
                  type="Email"
                  value={email}
                  required={true}
                  onChange={(e) =>
                    dispatch({ type: "email", payload: e.target.value })
                  }
                  placeholder="example@email.com"
                  className="px-10 py-2 border border-[#909290] rounded-sm"
                />
              </div>
              <div className="my-3">
                <p className="text-xl font-semibold mbe-3">Passanger Name</p>
                <input
                  type="text"
                  value={name}
                  required={true}
                  onChange={(e) =>
                    dispatch({ type: "name", payload: e.target.value })
                  }
                  placeholder="John Doe"
                  className="px-10 py-2 border border-[#909290] rounded-sm"
                />
              </div>
              <div className="my-3">
                <p className="text-xl font-semibold mbe-3">Nationality</p>
                <input
                  type="text"
                  value={nationality}
                  required={true}
                  onChange={(e) =>
                    dispatch({ type: "nationality", payload: e.target.value })
                  }
                  placeholder="Nationality"
                  className="px-10 py-2 border border-[#909290] rounded-sm"
                />
              </div>
            </div>

            <div className="my-3">
              <div className="my-3">
                <p className="text-xl font-semibold mbe-3">Phone Number</p>
                <input
                  type="text"
                  value={pNumber}
                  required={true}
                  onChange={(e) =>
                    dispatch({ type: "pNumber", payload: e.target.value })
                  }
                  placeholder="+234 XXX XXX XXXX"
                  className="px-10 py-2 border border-[#909290] rounded-sm"
                />
              </div>
              <div className="my-3">
                <p className="text-xl font-semibold mbe-3">Date of Birth</p>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) =>
                    dispatch({ type: "dob", payload: e.target.value })
                  }
                  placeholder="MM/DD/YY"
                  className="px-10 py-2 border border-[#909290] rounded-sm"
                />
              </div>
              <div className="my-5">
                <p className="text-xl font-semibold mbe-3">Gender</p>
                {GENDER.map((gend) => (
                  <label key={gend.id} className="text-[1rem] me-5">
                    <input
                      type="radio"
                      value={gend.sex}
                      checked={gender === gend.sex}
                      onChange={(e) =>
                        dispatch({ type: "gender", payload: e.target.value })
                      }
                    />
                    {gend.sex}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-[#F5F7F9] p-15 rounded-sm my-15">
            <h3 className="font-semibold text-2xl mbe-3">
              Are you covered for your travels?
            </h3>
            <p className="mbe-3">
              Add your smart insurance for just extra $30.
            </p>
            {INSURANCE.map((inc) => (
              <label key={inc.id} className="text-[1rem] me-5">
                <input
                  type="radio"
                  value={inc.text}
                  checked={insurance === inc.text}
                  onChange={(e) =>
                    dispatch({ type: "insurance", payload: e.target.value })
                  }
                />
                {inc.text}
              </label>
            ))}
          </div>
          <div className="text-end mbe-15">
            <button
              onClick={(e) => e.preventDefault()}
              disabled={name && pNumber && nationality ? false : true}
              className="text-white px-5 text-[1.25rem] py-2 bg-[#009688] rounded-sm"
            >
              {name && pNumber && nationality ? (
                <Link to="/extraservices">Continue</Link>
              ) : (
                <p className="text-red-600 ">Continue</p>
              )}
            </button>
          </div>
        </form>
      </section>
      <Footer />
    </main>
  );
}
