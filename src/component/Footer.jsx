import React from 'react';

const HeroAndTrending = () => {
  const images = [
    'https://www.vitalthrills.com/wp-content/uploads/2026/01/riptrailernetflix5.jpg', // The Rip (current #1 in Nigeria)
    'https://i.redd.it/ucqeys40jome1.jpeg', // Materialists (official poster from Reddit/ promo sources)
    'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30820975_v_h9_ad.jpg', // Haq (from CineMaterial / IMDb-linked poster)
    'https://occ-0-8399-2568.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABamEBqhfklfrtlxtzpKJwhd6aY-bB_BScJSR1ok51mOeB0DwXvQvChxTerjgoOuQimx7PeEsQxlfmm0H_P_jW61e_03dxBnHjPjwRCbaEyHVvQ3fRMBBf-vu4c_GkuP-oQyyjTXNLUgP2w3GWLbrhb5wKAaM7Bz1Hpwa_aaPTdaDdw.jpg?r=636', // People We Meet on Vacation (your original working one, still trending)
    'https://m.media-amazon.com/images/I/81kn7RuDC7L.jpg', // Mafia Mamma (common in top lists)
    'https://carbon-media.accelerator.net/0000000ejaa/gPNFAwcgNA6fUWkfZDMZUN;640x480.jpeg?auto=webp', // The Herd
    'https://www.telugutimes.net/en/wp-content/uploads/sites/2/2025/10/akhanda2.jpg', // Akhanda 2: Thaandavam (trending high)
    'https://occ-0-8399-2568.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABamEBqhfklfrtlxtzpKJwhd6aY-bB_BScJSR1ok51mOeB0DwXvQvChxTerjgoOuQimx7PeEsQxlfmm0H_P_jW61e_03dxBnHjPjwRCbaEyHVvQ3fRMBBf-vu4c_GkuP-oQyyjTXNLUgP2w3GWLbrhb5wKAaM7Bz1Hpwa_aaPTdaDdw.jpg?r=636', // Fallback trending title poster
    'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30820975_v_h9_ad.jpg', // The Great Flood
    'https://occ-0-8399-2568.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABamEBqhfklfrtlxtzpKJwhd6aY-bB_BScJSR1ok51mOeB0DwXvQvChxTerjgoOuQimx7PeEsQxlfmm0H_P_jW61e_03dxBnHjPjwRCbaEyHVvQ3fRMBBf-vu4c_GkuP-oQyyjTXNLUgP2w3GWLbrhb5wKAaM7Bz1Hpwa_aaPTdaDdw.jpg?r=636', // Fallback trending title poster
  ];

  const movieTitles = [
    'The Rip',
    'Materialists',
    'Haq',
    'People We Meet on Vacation',
    'Mafia Mamma',
    'The Herd',
    'Akhanda 2: Thaandavam',
    'The Waiter',
    'The Great Flood',
    'Magik Rompak',  // or adjust to another trending if preferred
  ];

  return (
    <>
      <div className='sola'>
        <div className='nav'>
          <h1 className='netflixtext'>NETFLIX</h1>
          <button className='sighin'>SignIn</button>
        </div>
        <div className='herosection'>
          <h1 className='herotext'>Unlimited movies,</h1>
          <h1 className='herotext'>shows, and more</h1>
          <p className='smallhero'>
            Starts at ₦2,500. Cancel anytime. <br /> <br />
            Ready to watch? Enter your email to create or restart your membership.
          </p>
           <div>
             <div className="emailbox">
    <input type="email" placeholder="Email address" className="emailinput" />
    <button className="getstarted"> Get Started → </button>
  </div>

         
        </div>
        </div>
       
      </div>

      <div className='netflix-row'>
        <button
          className='scroll-btn left-btn'
          onClick={() => document.querySelector('.netflix-row-posters').scrollBy(-300, 0)}
        >
          ‹
        </button>

        <div className='netflix-row-posters'>
          {images.map((image, index) => (
            <div className='netflix-item' key={index}>
              <div className='netflix-number'>{index + 1}</div>
              <div className='netflix-container'>
                <img src={image} alt={movieTitles[index]} />
              </div>
            </div>
          ))}
        </div>

        <button
          className='scroll-btn right-btn'
          onClick={() => document.querySelector('.netflix-row-posters').scrollBy(300, 0)}
        >
          ›
        </button>
      
     
          
      </div>
          <div className="hello-wrapper">
      <h2 className="hello-title">More Reasons to Join</h2>
      <div className="container-row">
        <div className="box">
          <h2>Enjoy on your TV</h2>
          <p>Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</p>
        </div>
        <div className="box">
          <h2>
            Download your shows to watch offline
          </h2>
          <p>Save your favorites easily and always have something to watch</p>
        </div>
        <div className="box">
          <h2>Watch everywhere</h2>
          <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.

</p>
        </div>
        <div className="box">
          <h2>Create profiles for kids</h2>
          <p>Send kids on adventures with their favorite characters in a space made just for them — free with your membership.</p>
        </div>
      </div>
    </div>
<div>
     <div className="hold">
      <h4 className="title">Frequently Asked Questions</h4>
      <div className="container">
        <div className="box1">
         
          <h2>What Is Netflix</h2>
          <div className='plus'>+</div>
        </div>
        <div className="box1">
          <h2>
        How does Netflix Cost
          </h2>
          <p className='plus'>+</p>
        </div>
        <div className="box1">
          <h2> Where can i Watch </h2>
           <p className='plus'>+</p>
        </div>
        <div className="box1">
          <h2>How Do i Cancel</h2>
          <p className='plus'>+</p>
        </div>
          <div className="box1">
          <h2>How can I cancel</h2>
          <p className='plus'>+</p>

          
        </div>
      </div>
    </div>
</div>
 <div>
  
 </div>


<div className="footer">
  <p>Questions? Call 0800-123-4567</p>
  <div className="footer-links">
    <div>
      <ul>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Investor Relations</a></li>
        <li><a href="#">Privacy</a></li>
        <li><a href="#">Speed Test</a></li>
      </ul>
    </div>
    <div>
      <ul>
        <li><a href="#">Help Center</a></li>
        <li><a href="#">Jobs</a></li>
        <li><a href="#">Cookie Preferences</a></li>
        <li><a href="#">Legal Notices</a></li>
      </ul>
    </div>
    <div>
      <ul>
        <li><a href="#">Account</a></li>
        <li><a href="#">Ways to Watch</a></li>
        <li><a href="#">Corporate Information</a></li>
        <li><a href="#">Only on Netflix</a></li>
      </ul>
    </div>
    <div>
      <ul>
        <li><a href="#">Media Center</a></li>
        <li><a href="#">Terms of Use</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>
    </div>
  </div>
  <select>
    <option>English</option>
    <option>Hausa</option>
    <option>Igbo</option>
    <option>Yoruba</option>
  </select>
  <p>Netflix Nigeria</p>
</div>

    </>
  );
};

export default HeroAndTrending;