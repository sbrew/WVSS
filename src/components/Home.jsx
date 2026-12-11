import React, { useState, useEffect } from 'react';
import './Home.css';
import Slider from 'react-slick';  // Import React Slick
import bcsfLogo from '../assets/BCSFLogo.png';
import bcsfLogo2 from '../assets/BCSFLogo2.jpg';
import rafflepic2425 from '../assets/rafflepic2425.jpeg';
import sponsorAlpine from '../assets/Alpine Building Operations & Maintenance.png';
import sponsorAmped from '../assets/Amped Up Electrical.png';
import sponsorBeSeen from '../assets/Be Seen Street Team.png';
import sponsorBeyond from '../assets/Beyondbnb.png';
import sponsorBrockmeyer from '../assets/Brockmeyer Landscaping.png';
import sponsorColumbiaFreight from '../assets/Columbia Valley Freight.png';
import sponsorDaveMcGrath from '../assets/CIR Realty - Dave McGrath.png';
import sponsorHorsethief from '../assets/Horsethief Creek Pub & Eatery.png';
import sponsorIon from '../assets/ION2 Progression Suspension.png';
import sponsorKoolCountry from '../assets/Kool Country Towing & Auto Wrecking.png';
import sponsorLandquest from '../assets/LandQuest Realty (SVG).png';
import sponsorPalliser from '../assets/Palliser Printing & Signs.png';
import sponsorPeaks from '../assets/Peaks Storage Solutions.png';
import sponsorSuperStarr from '../assets/SuperStarr Cleaning.png';
import sponsorSyndicate from '../assets/Syndicate Boardshop.png';
import sponsorAllSeasons from '../assets/All Seasons Motor Sports.png';
import sponsorEmsonMarine from '../assets/Emson Maintenance & Marine.png';
import sponsorTobyCreek from '../assets/Toby Creek Adventures.png';
import sponsorDiamondHeating from '../assets/Diamond Heating & Spas.png';
import sponsorRockwall from '../assets/Rockwall Drywall Systems.png';
import sponsorColumbiaEngineering from '../assets/Columbia Valley Engineering.png';
import sponsorValhalla from '../assets/Valhalla Pure Outfitters.png';
import sponsorDaraDolphins from '../assets/Dara_s Dolphins Transportation.png';
import sponsorKenpesqt from '../assets/Kenpesq_t.png';
import sponsorWindsorPlywood from '../assets/Windsor Plywood (Invermere Skidoo Club sign).png';
import sponsorValbella from '../assets/Valbella Gourmet Foods.png';


const SponsorTier = ({ title, sponsors, tierClass }) => (
  <div className={`sponsor-tier ${tierClass}`}>
    <h3 className="sponsor-tier-title">{title}</h3>

    <div className="sponsor-tier-grid">
      {sponsors.map((sponsor) => (
        <div className="sponsor-card" key={sponsor.name}>
          {sponsor.logo ? (
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              className="sponsor-logo"
            />
          ) : (
            <span className="sponsor-name">
              {sponsor.name}
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);

function Home() {
  const today = new Date();
  const raffleEndDate = new Date(today.getFullYear(), 11, 5, 23, 59, 59);
  const showRaffle = today <= raffleEndDate;
  const month = today.getMonth();
  const day = today.getDate();
  const [facebookPost, setFacebookPost] = useState(null);

  const CLOSURE_TEXT = "Please be aware that the Forster area is closed to motorized vehicles from June 1st - November 30th. " + "We kindly ask that everyone respect this closure.\n" + "If you have any questions regarding the closure, please feel free to reach out to us.";

  const SEASON_TEXT = {
    closed: { bannerText: CLOSURE_TEXT, catamountText: "" },
    winter: { bannerText: "The Forster area is open.",
      catamountText: "Catamount Glacier will be open to snowmobiling February 15 to May 31." },
      spring: { bannerText: "", catamountText: "Forster and Catamount areas are wide open." }
    };
      // Dates are compared as MMDD numbers, e.g. Dec 1 -> 1201
  const getSeason = (date) => { const mmdd = (date.getMonth() + 1) * 100 + date.getDate();
      if (mmdd >= 601 && mmdd <= 1130) return "closed"; // Jun 1 – Nov 30
      if (mmdd >= 215 && mmdd <= 531) return "spring"; // Feb 15 – May 31
      return "winter"; // Dec 1 – Feb 14
    };
  const getBannerAndCatamountText = (date = new Date()) => SEASON_TEXT[getSeason(date)];
  const { bannerText, catamountText } = getBannerAndCatamountText();

  // useEffect(() => {
  //   const fetchFacebookPost = async () => {
  //     const pageId = 'WindermereValleySnowmobiling';  // Facebook page name or ID
  //     const accessToken = 'EAAS1HqzxeZCgBOZCEERNJUgJDeftHlWberrWK22KLZA6jArmlrJFaJ0wWvnuK0mvm10tCo9h05nLrhh97PGoNZCAdiw8wGB8uTMi2OoicP763Fqcx2ZBPWiLmlXAnZC5xZANMkgzDJZAkpDzC8MVDavb99E4RTdIXBOL6OFCy1dGghlifHU7CL9uoBaA1SZAlVHkcT8TTRyEZAFZAiIP5iCAx71yZCryyNl49FGhy2zOFdwPdC9AJBCBJZAZCoYHK8aYkZD'; // Use your Facebook Page Access Token

  //     try {
  //       // Fetch the latest post from the Facebook Page
  //       const response = await fetch(
  //         `https://graph.facebook.com/${pageId}/posts?access_token=${accessToken}`
  //       );
  //       const data = await response.json();

  //       if (data.data && data.data.length > 0) {
  //         const latestPost = data.data[0]; // Get the most recent post
  //         setFacebookPost(latestPost);
  //       } else {
  //         console.error('No posts found');
  //       }
  //     } catch (error) {
  //       console.error('Error fetching Facebook posts:', error);
  //     }
  //   };

  //   fetchFacebookPost();
  // }, []);

  return (
    <section>
      {(bannerText || catamountText) &&
        <div className="home-banner">
          {bannerText && <p>{bannerText}</p>}
          {catamountText && <p>{catamountText}</p>}
        </div>
      }

      <h1 className="home-title">Come Ride With Us</h1>
      <div className="home-buttons">
        <a
          href="https://app.amilia.com/store/en/windermere-valley-snowmobile-club/shop/programs/91912?subCategoryIds=5317994"
          target="_blank"
          rel="noopener noreferrer"
          className="home-button"
        >
          Membership
        </a>
        <a
          href="https://app.amilia.com/store/en/windermere-valley-snowmobile-club/shop/programs/calendar/91913?view=month&scrollToCalendar=true"
          target="_blank"
          rel="noopener noreferrer"
          className="home-button"
        >
          Trail Passes
        </a>
      </div>

      {/* <div className="home-social">
      <div className="home-facebook">
          {facebookPost ? (
            <div className="facebook-post">
              <h3>Latest Facebook Post</h3>
              <p>{facebookPost.message}</p>
              {facebookPost.link && (
                <a href={facebookPost.link} target="_blank" rel="noopener noreferrer">
                  Read more
                </a>
              )}
            </div>
          ) : (
            <p>Loading latest Facebook post...</p>
          )}
        </div>
        <div className="home-instagram"> */}
      {/* Placeholder for Instagram gallery */}
      {/* <p>Instagram Gallery Placeholder</p>
        </div>
      </div> */}


      {/* Updated Raffle Section */}
      {showRaffle && (
        <div className="home-Raffle-section">
          <h2 className="section-header">Windermere Valley Snowmobile Society 50/50</h2>
          <div className="column-right">
            <img src={rafflepic2425} alt="Raffle Prizes" />
          </div>
          <div className="two-column">
            {/* <div className="column-left">
              <h5 className="prize-header">FIRST PRIZE</h5>
              <p>
                Klim Aspect 16 Avalanche airbag pak with Alpride E2 air bag system
                (Valued at $1800)
              </p>
              <h5 className="prize-header">SECOND PRIZE</h5>
              <p>
                Mammut Barryvox S transceiver
                Mammut 320 Probe
                Mammut Alugator Pro Light Shovel/Hoe
                (Combined value of $855)
              </p>
              <h5 className="prize-header">THIRD PRIZE</h5>
              <p>
                $500 value of local restaurant gift certificates
              </p>
            </div> */}
          </div>
          <h3 className="section-subheader">Tickets on sale until December 5</h3>
          <div className="section-button">
            <a
              href="https://www.rafflebox.ca/raffle/wvs"
              target="_blank"
              rel="noopener noreferrer"
              className="explore-button"
            >
              Enter Here!
            </a>
          </div>
          <p className="raffle-funds-text">
            Proceeds from the raffle will go directly toward supporting the
            maintenance and upkeep of our groomers, trails, and cabins, helping
            us keep the Windermere Valley riding experience safe, enjoyable,
            and accessible for everyone.
          </p>
        </div>
      )}
      {/* Sponsors Section */}
<section className="sponsors-section">
  <div className="sponsors-banner">
    <h2 className="section-header">Our Sponsors</h2>

    {/* BRONZE */}
    <SponsorTier
      title="BRONZE"
      tierClass="bronze"
      sponsors={[
        { name: "Beyond BNB", logo: sponsorBeyond },
        { name: "Amped Up Electrical", logo: sponsorAmped },
        { name: "Dave McGrath Real Estate", logo: sponsorDaveMcGrath },
        { name: "NAPA / Kool Country", logo: sponsorKoolCountry },
        { name: "Columbia Valley Engineering", logo: sponsorColumbiaEngineering }, 
        { name: "All Seasons Motorsports", logo: sponsorAllSeasons },
        { name: "Emson Marine", logo: sponsorEmsonMarine },
        { name: "Ion Suspension", logo: sponsorIon },
      ]}
    />

    {/* SILVER */}
    <SponsorTier
      title="SILVER"
      tierClass="silver"
      sponsors={[
        { name: "Brockmeyer Landscaping", logo: sponsorBrockmeyer },
        { name: "Columbia Valley Freight", logo: sponsorColumbiaFreight },
        { name: "Toby Creek Adventures", logo: sponsorTobyCreek },
        { name: "Diamond Heating", logo: sponsorDiamondHeating },
        { name: "Rockwall Drywall", logo: sponsorRockwall },
        { name: "Kenpesqt", logo: sponsorKenpesqt },
      ]}
    />

    {/* AFFILIATE */}
    <SponsorTier
      title="AFFILIATE"
      tierClass="affiliate"
      sponsors={[
        { name: "Syndicate Boardshop", logo: sponsorSyndicate },
        { name: "Peaks Storage Solutions", logo: sponsorPeaks },
        { name: "Horsethief Pub", logo: sponsorHorsethief },
        { name: "Landquest", logo: sponsorLandquest },
        { name: "Vahalla Outfitters", logo: sponsorValhalla },
        { name: "Dara Dolphins", logo: sponsorDaraDolphins },
      ]}
    />

    {/* GOLD */}
    {/* <SponsorTier
      title="GOLD"
      tierClass="gold"
      sponsors={[]}
    /> */}

    {/* PLATINUM */}
    {/* <SponsorTier
      title="PLATINUM"
      tierClass="platinum"
      sponsors={[
      ]}
    /> */}

    {/* WVSS BUSINESS SUPPORT */}
    <SponsorTier
      title="WVSS BUSINESS SUPPORT"
      tierClass="business-support"
      sponsors={[
        { name: "Palliser Printing", logo: sponsorPalliser },
        { name: "Windsor Plywood", logo: sponsorWindsorPlywood },
        {
          name: "Alpine Building Operations & Maintenance",
          logo: sponsorAlpine,
        },
        { name: "Be Seen Street Team", logo: sponsorBeSeen },
        { name: "Super Starr Cleaning", logo: sponsorSuperStarr },
        { name: "Valbella", logo: sponsorValbella },
      ]}
    />

    {/* GROOMING SPONSORSHIP */}
    <SponsorTier
      title="GROOMING SPONSORSHIP"
      tierClass="grooming"
      sponsors={[
        { name: "M&H Logging" },
        { name: "Wildwynd Resources" },
        { name: "Chasse Holdings" },
      ]}
    />

  </div>
</section>

      <div className="home-proud-member" style={{ paddingBottom: '10px' }}>
        <p>Proud Member</p>
        <a href="https://bcsf.org/" target="_blank" rel="noopener noreferrer">
          <img
            className="bcsf-logo"
            srcSet={`${bcsfLogo} 150w, ${bcsfLogo2} 250w`}
            sizes="(max-width: 250px) 150px, 250px"
            src={bcsfLogo2}
            alt="BCSF"
          />
        </a>
      </div>
    </section>
  );
}

export default Home;
