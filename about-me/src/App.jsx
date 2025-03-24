import React from 'react'
import Favorites from './components/Favorites.jsx';
import Life from './components/Life.jsx';
import Socials from './components/Socials.jsx';

function App() {

  const favorites = [
    {
      media: "https://musicart.xboxlive.com/7/9a555100-0000-0000-0000-000000000002/504/image.jpg",
      title: "The Polar Express"
    },
    {
      media: "https://m.media-amazon.com/images/M/MV5BZjkxZWJiNTUtYjQwYS00MTBlLTgwODQtM2FkNWMyMjMwOGZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      title: "Money Heist"
    },
    {
      media: "https://resizing.flixster.com/83UQXPP7xfgkSiO0pxP15TX0tYE=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvNjFiZDAyNGYtYzQ5MS00ODg2LWFiYTctMzNmNmFiYjAwNjMwLmpwZw==",
      title: "The Marvelous Mrs. Maisel"
    },
    {
      media: "https://m.media-amazon.com/images/M/MV5BMTk1MzY1MzU1MF5BMl5BanBnXkFtZTcwOTQ2NjM3MQ@@._V1_.jpg",
      title: "Journey to the Center of the Earth"
    }
  ];

  const life = [
    {
      picture: "soccer.png",
      description: "AI media day pics for our intramural soccer team"
    },
    {
      picture: "mile.png",
      description: "The Midnight Mile and a celebratory slice of Ledo's"
    },
    {
      picture: "football.png",
      description: "Sunny football game vs USC"
    },
    {
      picture: "brother.png",
      description: "First family visit at UMD before my brother also goes to college"
    },
    {
      picture: "ant.png",
      description: "Halloween..."
    },
    {
      picture: "flag.png",
      description: "IM women's flag football champs but I shrunk the shirt"
    },
  ]

  const socials = [
    {
      link: "https://www.instagram.com/angelango621",
      icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
      description: "Instagram logo",
      handle: "@angelango621"
    },
    {
      link: "https://www.linkedin.com/in/ngo-angela",
      icon: "https://static.vecteezy.com/system/resources/previews/016/716/470/non_2x/linkedin-icon-free-png.png",
      description: "LinkedIn logo",
      handle: "@ngo-angela"
    },
    {
      link: "https://in.pinterest.com/greenuht/",
      icon: "https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png",
      description: "Pinterest logo",
      handle: "@greenuht"
    },
    {
      link: "https://open.spotify.com/user/greencrocs",
      icon: "https://images.seeklogo.com/logo-png/40/2/spotify-logo-png_seeklogo-408560.png",
      description: "Spotify Logo",
      handle: "@greencrocs"
    }, 
    {
      link: "https://www.roblox.com/users/294469130/profile",
      icon: "https://seeklogo.com/images/R/roblox-logo-3CD7ECE135-seeklogo.com.png",
      description: "Roblox logo",
      handle: "@06GreenPanda"
    }
  ];

  // TAILWIND
  const flexbox = "flex flex-row justify-around p-2.5";

  return (
    /*
      As you may have noticed, all CSS is within the "className" attribute.
      This is how you incorporate Tailwind in any element!
    */

    // Render body of html below
    // add marquee animation first thing

    /*






      <section id="facts" className="text-section">
        <h3>Rapid fire facts</h3>
        <div class="flex-box">
          <div>
            <ul>
              <li>Vietnamese</li>
              <li>Fall/winter person turned summer lover</li>
              <li>Always carrying chapstick</li>
              <li>"Now or never"</li>
              <li>"Actually life is beautiful and I have time"</li>
            </ul>
          </div>
          <div>
            <ul>
              <li>Favorite color: green</li>
              <li>Favorite food: any noodle variation</li>
              <li>Superpower choice: telekenesis</li>
              <li>Best holiday: Christmas</li>
              <li>Best fruits: mango & watermelon</li>
            </ul>
          </div>
        </div>
        <div className="flex-box">
          <img src="https://amandasushma.com/wp-content/uploads/2021/12/personality-type.jpg?w=1200" width="33%" />
          <img src="https://www.buildingbeautifulsouls.com/wp-content/uploads/2015/12/Aquarius-Zodiac-Star-Sign-Traits-Personality-Characteristics-1280x960.jpg" width="33%" />
          <img src="https://www.morishnuts.com.au/cdn/shop/articles/MN-Blog_0000s_0003_Background.jpg?v=1700616337" width="33%" />
        </div>
      </section>

    */
   
    <>
      <section id="about">
        <div className={flexbox}>
          <div>
            <h1 id="name">Angela Ngo</h1>
            <h2>About Me!</h2>
            <div className="">
              <p>Hii! I’m a freshman majoring in Computer Science from Frederick, MD. I love going out to eat 
              different cuisines at new places, working out, watching movies with my friends, traveling, learning the guitar, 
              being outside, listening to music, and playing intramural sports at UMD! I’m super 
              excited to be a part of this club and meet all of you! Learn more about me below ↓</p>
            </div>
          </div>
          <div>
            <img src="testudo.PNG" alt="Me and Testudo" className="h-25" />
          </div>
        </div>
      </section>

      <section id="music-embed" className={flexbox}>
        <div className="item-center flex">
          <img src="fish.PNG" className="h-75" alt="Me and a fish" />
        </div>
        <div id="embed">
          <h3>Check out what I'm playing on repeat!</h3>
          <iframe className="rounded-2xl h-112 width-<4/5>" src="https://open.spotify.com/embed/playlist/37i9dQZF1EpjeBzB9UN9x7?utm_source=generator" frameBorder="1" 
            allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
		  </section>

      <section id="favorites">
        <h3 className="text-center p-2.5 text-white bg-[#2d0640]">Some of My Favorite Shows and Movies</h3>
        <div className={flexbox}>
          {favorites.map(favorite => <Favorites favorite={favorite} />)}
        </div>
		  </section>

      <section id="life" className="mb-12 p-5 text-center bg-[#dbcad1]">
        <h2 className="text-center mb-2.5 text-5xl text-[#2d0640]">My Life Recently</h2>
        <div className={flexbox}>
          {life.map(event => <Life life={event} />)}
        </div>
      </section>

      <section id="socials">
        <h2 className="text-center mb-2.5 text-5xl text-[#2d0640] underline">Connect with me</h2>
        <div className={flexbox}>
          {socials.map(social => <Socials social={social} />)}
        </div>
      </section>

      <footer>
        <p>Contact: ango6@terpmail.umd.edu</p>
        <p>© 2025 Angela Ngo.</p>
      </footer>
    </>
  )
}

export default App;
