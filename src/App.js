import React from 'react';
import logo from './logo.svg';
import back from './assets/Key Art Portrait Original.png'
import title from './assets/silksong_logo_white_4k_White.png'
import './App.css';

function App() {
  return (
    <div>
      <header class="hero">

        <div class="hero-bg"></div>

        <div class="hero-overlay"></div>

        <div class="hero-top">
            <div class="team-logo">
                <img src={back} alt="Descripción de la imagen"/>
            </div>

            <nav class="socials">
                <a href="#">X</a>
                <a href="#">f</a>
                <a href="#">♥</a>
            </nav>
        </div>

        <img src={back} alt="Descripción de la imagen"/>

    </header>


    <section class="intro">
        <h1>Ascend to the Peak of a Haunted Kingdom</h1>
    </section>


    <main class="content">

        <section class="feature-row">

            <div class="feature-image">
                <img src={back} alt="Descripción de la imagen"/>
            </div>

            <div class="feature-text">
                <h2>Captured and Taken to a Distant Land</h2>

                <p>
                    The lethal hunter Hornet finds herself caught in a vast,
                    unfamiliar kingdom. She must battle foes, seek out allies,
                    and solve mysteries as she ascends on a deadly pilgrimage
                    towards the kingdom's peak.
                </p>

                <p>
                    Bound by silk and guided by echoes of her past, Hornet
                    will uncover through this strange world, confront powerful
                    enemies and discover the secrets that lie hidden within.
                </p>
            </div>

        </section>


        <section class="feature-row reverse">

            <div class="feature-image">
                <img src={back} alt="Descripción de la imagen"/>
            </div>

            <div class="feature-text">
                <h2>Lethal Acrobatic Action</h2>

                <p>
                    Hornet must master a whole new suite of powerful moves to
                    survive. Slash through devastating attacks, learn incredible
                    silk abilities, and craft deadly tools in order to overcome
                    the kingdom's challenges.
                </p>

                <p>
                    Over 200 ferocious foes stand between Hornet and the shining
                    citadel crowning the kingdom. Battle beasts and assassins,
                    conquer monsters and knights, and face them all with bravery
                    and skill.
                </p>
            </div>

        </section>


        <section class="feature-row">

            <div class="feature-image">
                <img src={back} alt="Descripción de la imagen"/>
            </div>

            <div class="feature-text">
                <h2>Beauty and Wonder in a Haunted World</h2>

                <p>
                    The vast interconnected world of Hollow Knight: Silksong
                    is brought vividly to life in a traditional hand-crafted
                    2D style.
                </p>

                <p>
                    Discover cities of song, coral forests, haunted
                    settlements and ancient kingdoms filled with strange
                    creatures and breathtaking wonders.
                </p>
            </div>

        </section>
    </main>
    <section class="trailer">
      <div class="trailer-container">
          <iframe
            src="https://www.youtube.com/embed/6XGeJwsUP9c"
            title="Hollow Knight: Silksong - Release Trailer"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>
    </section>
    </div>
  );
}

export default App;
