import React from 'react';
import logo from './logo.svg';
import back from './assets/Key Art Portrait Original.png';
import grotto from './assets/01_grotto.png';
import coral from './assets/02_coral.png'
import bellbeast from './assets/010_bellbeast.png'
import three_games from './assets/silksong-fisical-games.webp';
import title from './assets/silksong_logo_white_4k_White.png';
import white_logo from './assets/logos/Team_Cherry_Logo_White.png';
import ari_gibson from './assets/team/ari-gibson.webp';
import william_pellen from './assets/team/william-pellen.webp';
import jasmine_vine from './assets/team/jasmine-vine.webp';
import unity from './assets/made-unity.svg';
import silksong_promo from './assets/Silksong_Promo_03.png';

import steam from './assets/logos/steam-logo.webp';
import gog from './assets/logos/gog-logo.webp';
import humble from './assets/logos/humble-logo.webp';
import ps4 from './assets/logos/PS4+Logo.webp';
import xbox from './assets/logos/XboxGamePass-logo.webp';
import nintendo from './assets/logos/nintendo-logo.webp';
import switch2 from './assets/logos/switch2_logo.webp';
import ps5 from './assets/logos/PS5_logo.webp';

import x from './assets/logos/x-logo.png';
import youtube from './assets/logos/youtube-logo.png';
import facebook from './assets/logos/facebook-logo.png';
import blsky from './assets/logos/bluesky-logo.png';
import x_white from './assets/logos/x-white-logo.png';
import facebook_white from './assets/logos/facebook-white-logo.png';
import blsky_white from './assets/logos/blsky-white-logo.png';

import './App.css';

function App() {
  return (
    <div>
      <header class="hero">

        <div class="hero-bg"></div>

        <div class="hero-overlay"></div>

        <div class="hero-top">
            <div class="team-logo">
                <img src={white_logo} alt="Descripción de la imagen"/>
            </div>

            <nav class="socials">
                <a href="#"><img src={x_white} alt="Descripción de la imagen"/></a>
                <a href="#"><img src={facebook_white} alt="Descripción de la imagen"/></a>
                <a href="#"><img src={blsky_white} alt="Descripción de la imagen"/></a>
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
                  <img src={grotto} alt="Descripción de la imagen"/>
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
                  <img src={coral} alt="Descripción de la imagen"/>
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
                  <img src={bellbeast} alt="Descripción de la imagen"/>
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
      <div className='poster'>
        <section class="platforms">
          <div class="platform-logo steam">
            <img src={steam} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo gog">
            <img src={gog} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo humble">
            <img src={humble} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo ps4">
            <img src={ps4} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo xbox">
            <img src={xbox} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo switch">
            <img src={nintendo} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo switch2">
            <img src={switch2} alt="Descripción de la imagen"/>
          </div>

          <div class="platform-logo ps5">
            <img src={ps5} alt="Descripción de la imagen"/>
          </div>

        </section>

        <section class="sell-image">
          <img src={three_games} alt="Descripción de la imagen"/>
        </section>
      </div>
      <div className='unity-section'>
        <div class="unity-section__overlay"></div>
        <div class="unity-section__content">
          <img class="unity-section__logo" src={unity} alt="Descripción de la imagen"
          />

          <p class="unity-section__description">
            Learn about the methods we used to make Hollow Knight, and about the
            engine under-pinning the whole game.
          </p>

          <a href="#" class="unity-section__button">
            DETAILS
          </a>
        </div>
        </div>
        <div className='container'>
          <img src={white_logo} alt="Descripción de la imagen" class="logo"/>

          <a
            href="#"
            class="website-button"
          >
            Visit the Team Cherry Site
          </a>

          <p class="intro-bio">
            Hollow Knight: Silksong is being developed by Team Cherry in Adelaide,
            South Australia. We're a team of 3 people who, alongside making the game,
            are responsible for building these websites, cutting those game trailers,
            and much more. Though it's a lot of work, we love doing it, and it's made
            even more enjoyable by the enthusiastic support we've received from fans
            this whole way.
          </p>

          <section class="team">

            <article class="member">
              <img src={ari_gibson} alt="Descripción de la imagen" class="member-image"/>

              <h2>Ari Gibson</h2>

              <p>
                Ari is responsible for game design alongside William. He creates
                the game's art, environments and animates hundreds of bugs.
              </p>
            </article>

            <article class="member">
              <img src={william_pellen} alt="Descripción de la imagen" class="member-image"/>

              <h2>William Pellen</h2>

              <p>
                William designs the game along with Ari. He creates the enemy, boss
                and game behaviour for Hollow Knight. If an enemy seems too
                challenging or a puzzle seems insurmountable, blame him!
              </p>
            </article>

            <article class="member">
              <img src={jasmine_vine} alt="Descripción de la imagen" class="member-image"/>

              <h2>Jasmine Vine</h2>

              <p>
                Jasmine is Silksong's supremely talented coder. She's been building
                out the systems for Silksong, tightening and optimising and adding
                a suite of all new exciting features.
              </p>
            </article>
          </section>
          <div class="footer">

          <div class="social-links">
            <a href="#" class="social-link x" aria-label="X">
              <i class="fa-brands fa-x-twitter"><img src={x} alt="Descripción de la imagen" class="member-image"/></i>
            </a>

            <a href="#" class="social-link youtube" aria-label="YouTube">
              <i class="fa-brands fa-youtube"><img src={youtube} alt="Descripción de la imagen" class="member-image"/></i>
            </a>

            <a href="#" class="social-link facebook" aria-label="Facebook">
              <i class="fa-brands fa-facebook-f"><img src={facebook} alt="Descripción de la imagen" class="member-image"/></i>
            </a>

            <a href="#" class="social-link" aria-label="Social">
              <i class="fa-solid fa-butterfly"><img src={blsky} alt="Descripción de la imagen" class="member-image"/></i>
            </a>
          </div>

          <div class="copyright">
            Hollow Knight is © Copyright 2026 Team Cherry
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
