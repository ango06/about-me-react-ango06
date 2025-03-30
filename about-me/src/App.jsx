import React from 'react'
import Images from './components/Images.jsx';
import Life from './components/Life.jsx';
import Facts from './components/Facts.jsx';
import Socials from './components/Socials.jsx';

function App() {

  // INFORMATION
  const favorites = [
    {
      media: "https://musicart.xboxlive.com/7/9a555100-0000-0000-0000-000000000002/504/image.jpg",
      title: "The Polar Express",
      attr: "m-5 h-75 shadow-[5px_5px_5px_black]"
    },
    {
      media: "https://m.media-amazon.com/images/M/MV5BZjkxZWJiNTUtYjQwYS00MTBlLTgwODQtM2FkNWMyMjMwOGZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      title: "Money Heist",
      attr: "m-5 h-75 shadow-[5px_5px_5px_black]"
    },
    {
      media: "https://resizing.flixster.com/83UQXPP7xfgkSiO0pxP15TX0tYE=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvNjFiZDAyNGYtYzQ5MS00ODg2LWFiYTctMzNmNmFiYjAwNjMwLmpwZw==",
      title: "The Marvelous Mrs. Maisel",
      attr: "m-5 h-75 shadow-[5px_5px_5px_black]"
    },
    {
      media: "https://m.media-amazon.com/images/M/MV5BMTk1MzY1MzU1MF5BMl5BanBnXkFtZTcwOTQ2NjM3MQ@@._V1_.jpg",
      title: "Journey to the Center of the Earth",
      attr: "m-5 h-75 shadow-[5px_5px_5px_black]"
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
  const facts = [
    {
      set: [
        "Vietnamese",
        "Fall/winter person turned summer lover",
        "Always carrying chapstick",
        "Better late than never",
        "Actually life is beautiful and I have the time"
      ]
    },
    {
      set: [
        "Favorite color: green",
        "Favorite food: any noodle variation",
        "Superpower choice: telekenesis",
        "Best holiday: Christmas",
        "Best fruits: mango & watermelon"
      ]
    }
  ];
  const factsImgs = [
    {
      media: "https://amandasushma.com/wp-content/uploads/2021/12/personality-type.jpg?w=1200",
      title: "Personality type",
      attr: "w-1/3 active:animate-bounce"
    },
    {
      media: "https://www.buildingbeautifulsouls.com/wp-content/uploads/2015/12/Aquarius-Zodiac-Star-Sign-Traits-Personality-Characteristics-1280x960.jpg",
      title: "Aquarius zodiac sign",
      attr: "w-1/3 active:animate-bounce"
    },
    {
      media: "https://www.morishnuts.com.au/cdn/shop/articles/MN-Blog_0000s_0003_Background.jpg?v=1700616337",
      title: "Year of the dog",
      attr: "w-1/3 active:animate-bounce"
    }
  ];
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
  const flexbox = "flex flex-row justify-around";
  // LINKS
  const spotifyEmbed = "https://open.spotify.com/embed/playlist/37i9dQZF1EpjeBzB9UN9x7?utm_source=generator";
  const vinylIMG = "https://gallery.yopriceville.com/downloadfullsize/send/14219";

  return (
    <>
      <style>
        {`
          @keyframes pulseColor {
            0%, 100% { color: #2d0640; }
            50% { color: white; }
          }
          .animate-pulse-color {
            animation: pulseColor 2s ease-in-out infinite;
          }

          @keyframes marquee {
            to { transform: translateX(50%); }
          }
          .marquee {
            display: flex;
            animation: marquee var(--speed, 20s) linear infinite var(--direction, forwards);
            width: max-content;
          }
        `}
      </style>

    	<header>
        <div className="overflow-clip">
          <div className="marquee whitespace-nowrap">
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
          </div>
        </div>
        {/*
        <div className="overflow-clip">
          <div className="marquee [--direction:reverse] whitespace-nowrap">
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
            <span>☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★ ☆★</span>
          </div>
        </div>
        */}
      </header>

      <section id="about" className="p-[50px] text-center">
        <div className={`${flexbox} items-center`}>
          <div>
            <h1 className="text-[100px] text-[#d9d0c3] m-[20px] font-bold [text-shadow:5px_5px_6px_#2d0640] [-webkit-text-stroke-width:5px] 
              [-webkit-text-stroke-color:#2d0640]">Angela Ngo</h1>
            <h2 className="text-[50px] text-[#2d0640] font-bold">About Me!</h2>
            <div className="m-[60px] p-[20px] bg-[#d9d0c3] rounded-3xl text-[#2d0640]">
              <p>Hii! I’m a freshman majoring in Computer Science from Frederick, MD. I love going out to eat different cuisines at new places, 
                working out, watching movies with my friends, traveling, learning the guitar, being outside, listening to music, and playing 
                intramural sports at UMD! I’m super excited to be a part of this club and meet all of you! Learn more about me below</p>
              <p className="text-[50px] animate-bounce">↓</p>
            </div>
          </div>
          <div>
            <img src="testudo.PNG" alt="Me and Testudo" className="justify-self-center w-2/3 rounded-xl border-14 border-[#d9d0c3]" />
          </div>
        </div>
      </section>

      <section id="music-embed" className="mb-[40px] p-[40px] bg-[#d9d0c3]">
        <div className={flexbox}>
          <div className="m-[0_20px] flex flex-col items-center">
            <img src="fish.PNG" className="h-[400px] m-5 shadow-[5px_5px_5px_black]" alt="Me and a fish" />
            <img src={vinylIMG} className="h-[200px] m-5 animate-spin [animation-duration:3000ms]" alt="Vinyl record" />
          </div>
          <div className="ml-[20px] text-center items-center grow">
            <h3 className="mb-[30px] text-[30px] text-[#7a1747] underline font-bold">Check out what I'm playing on repeat!</h3>
            <iframe className="justify-self-center rounded-2xl h-[520px] w-7/8 shadow-[5px_5px_5px_black]" src={spotifyEmbed} allow="autoplay; 
              clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen="" loading="lazy" ></iframe>
          </div>
        </div>
		  </section>

      <section id="favorites" className="m-[80px_0]">
        <h4 className="text-center text-[20px] p-[15px] text-white bg-[#2d0640] font-bold">Some of My Favorite Shows and Movies</h4>
        <div className={flexbox}>
          {favorites.map(favorite => <Images image={favorite} />)}
        </div>
		  </section>

      <section id="life" className="mb-[50px] p-[20px_20px_80px_20px] bg-[#dbcad1]">
        <h2 className="text-center m-[40px] text-5xl text-[#2d0640] font-bold [text-shadow:2px_2px_4px_white]">My Life Recently</h2>
        <div className={flexbox}>
          {life.map(event => <Life life={event} />)}
        </div>
      </section>

      <section id="facts" className="m-10 p-10 bg-[#d9d0c3] rounded-3xl">
        <h3 className="text-center mb-5 text-[20px] text-[#7a1747] font-bold">Rapid fire facts</h3>
        <div className={flexbox}>
          {facts.map(factSet => <Facts set={factSet} />)}
        </div>
        <div className={`${flexbox} mt-10`}>
          {factsImgs.map(image => <Images image={image} />)}
        </div>
      </section>

      <section id="socials" className="mt-15 mb-30 text-center">
        <h2 className="m-10 text-5xl text-[#2d0640] underline font-bold animate-pulse-color">Connect with me</h2>
        <div className={flexbox}>
          {socials.map(social => <Socials social={social} />)}
        </div>
      </section>

      <footer className="m-5">
        <p>Contact: ango6@terpmail.umd.edu</p>
        <p>© 2025 Angela Ngo.</p>
      </footer>
    </>
  )
}

export default App;