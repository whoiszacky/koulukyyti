import React from 'react';
import BenefitSection from './BenefitSection';

const Benefits = () => {
    return (
        <>
            <BenefitSection
                id="oppilas"
                title="Koulukuljetus oppilaan näkökulmasta – Turvallinen ja ajantasainen"
                description="Lapsi on aina ajan tasalla koulukyytinsä aikataulusta: hän tietää tarkalleen, milloin kyyti saapuu ja saa ilmoituksen, kun auto on lähestymässä. Tämä vähentää turhaa odottelua ja tekee aamurutiineista sujuvampia. Sovellus takaa myös sen, ettei koulukuljetuksen lakisääteistä maksimiaikaa ylitetä, varmistaen näin lapsen mukavan ja turvallisen matkan kouluun ja kotiin."
                imageSrc="/images/benefits/student.jpg"
                imagePosition="right"
            />

            <BenefitSection
                id="houltaja"
                title="Mielenrauhaa huoltajalle – Joustava koulukuljetuksen hallinta"
                description="Huoltajalla on täydet valtuudet hallinnoida lapsensa koulukyytejä joustavasti. Hän voi perua tai muokata kyytejä tarpeen mukaan, olipa kyse yksittäisestä kyydistä tai useammasta peräkkäisestä kyydistä. Lisäksi huoltaja voi kommunikoida suoraan kyyditykseen liittyvistä asioista ja saa kaikki tärkeät tiedotteet ja tapahtumailmoitukset sovelluksen kautta."
                imageSrc="/images/benefits/parent.jpg"
                imagePosition="left"
            >
                <p className="text-gray-600 text-lg leading-relaxed">
                    Sovellus pitää huoltajan ajan tasalla kyydin etenemisestä, ilmoittamalla tarkasti milloin kyyti on saapumassa sekä välittämällä tiedon mahdollisista viivästyksistä. Huoltaja saa myös vahvistuksen heti, kun lapsi on noussut kyytiin tai merkitty poissaolevaksi, sekä tiedon kun kyyti on päättynyt. Huoltajalla on myös mahdollisuus tarkastella kyyditystapahtumia jälkikäteen, mahdollistaen helpon seurannan ja turvallisuuden.
                </p>
            </BenefitSection>

            <BenefitSection
                id="kuljettaja"
                title="Kuljettajan työkalut – Ajantasaiset ajolistat ja parhaat reitit"
                description="Kuljettajalla on käytössään selkeä ja ajantasainen ajolista, joka kattaa noutopaikat, suunnitellut noutoajat sekä kyytiin nousevat oppilaat. Oppilaan nousu kyytiin voidaan kuitata joko suoraan sovelluksesta tai skannaamalla oppilaan QR-koodi, joka voi olla esillä joko oppilaan puhelimen näytöllä tai erillisessä kortissa. Tarvittaessa kuljettaja voi merkitä oppilaan poissaolevaksi sovelluksessa."
                imageSrc="/images/benefits/driver.jpg"
                imagePosition="right"
            >
                <div className="space-y-6">
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Kuljettaja voi lisäksi välittää tärkeää tietoa reitin kulusta, kuten mahdollisista viivästyksistä, varmistaen että kaikki reitin varrella olevat osapuolet pysyvät informoituna sovelluksen kautta.
                    </p>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Liikennöitsijä puolestaan voi itsenäisesti muokata kalustoaan ja ajovuorojaan, ja reittien optimointiominaisuus auttaa löytämään kulloinkin kalustokokoonpanolle optimaaliset reitit. Reittien optimointitoiminto tukee tässä tehtävässä, löytäen jatkuvasti parhaat mahdolliset reitit eri kalustokokoonpanoille, mikä tekee koulukuljetuspalvelusta sekä taloudellisesti että ekologisesti kestävämpää.
                    </p>
                </div>
            </BenefitSection>

            <BenefitSection
                id="kyydinjarjestelija"
                title="Kyydinjärjestelijän työkalut – Hallitse koulukuljetuksia tehokkaasti"
                description="Kyydinjärjestelijä voi hallita koulukyytejä kokonaisvaltaisesti ja tehokkaasti. Hänellä on mahdollisuus luoda, muokata ja tarkastella eri reittejä, sekä nähdä reittikohtaiset kyytitapahtumat reaaliajassa, mukaan lukien autojen sijainnit ja kyytien eteneminen. Järjestelijä voi myös tehdä tarvittavat peruutukset suoraan järjestelmässä."
                imageSrc="/images/benefits/coordinator.jpg"
                imagePosition="left"
            >
                <p className="text-gray-600 text-lg leading-relaxed">
                    Lisäksi kyydinjärjestelijä voi viestiä suoraan huoltajille ja oppilaille, olipa kyseessä yksittäiseen oppilaaseen liittyvä asia tai koko reittiä koskeva tiedote. Tämä varmistaa sujuvan ja avoimen viestinnän kaikkien osapuolten välillä, tehostaen koulukuljetuspalvelun toimintaa.
                </p>
            </BenefitSection>

            <BenefitSection
                id="reittisuunnittelu"
                title="Älykäs koulukuljetusten reittisuunnittelu – Optimoi tehokkuus ja säästöt"
                description="Sovelluksen yksi suurimmista vahvuuksista on älykäs reittien optimointi ja suunnittelu, joka huomioi kaluston, poimintapisteet ja kuljetettavien oppilaiden aikataulut. Tämä automatisoitu prosessi ottaa huomioon eri ikäisten lasten lakisääteiset kuljetusaikamaksimit sekä koulun alkamis- ja päättymisajat, eliminoiden tarpeen raskaalle ja mahdollisesti kalliille kiinteiden reittien suunnittelulle kerran sopimuskaudessa."
                imageSrc="/images/benefits/route-planning.jpg"
                imagePosition="right"
            >
                <div className="space-y-6">
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Aamu ja iltapäivän oppilaskuljetuksia ei tarvitse sitoa toisiinsa, vaan ne voidaan toteuttaa riippumattomina reittejä, jotka optimoidaan päivittäin koulun päättymisaikojen ja iltapäivätoimintojen mukaan. Tämä mahdollistaa kunnan kaikkien koulujen ja oppilaiden kustannustehokkaan kuljetuksen ja nopean reagoinnin esimerkiksi lukujärjestyksen muutoksiin tai poissaoloihin.
                    </p>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Hyvin suunnitellut reitit tuovat kustannussäästöjä kunnan talouteen, tukee kestävän kehityksen tavoitteita ja vihreitä arvoja vähentämällä kulutusta ja CO2 päästöjä.
                    </p>
                </div>
            </BenefitSection>

            <BenefitSection
                id="saastot"
                title="Tuoko tämä oikeasti säästöä?"
                description="Pyrimme tekemään järjestelmämme kokeilun ja hankinnan mahdollisimman vaivattomaksi ja pitämään käyttökulut kilpailukykyisinä. Hinnoittelustrategiamme on suunniteltu siten, että hinta oppilasta kohden laskee, kun kuljetusoppilaiden määrä kasvaa. Tämä tarkoittaa, että myös suurissa kokonaisuuksissa hintamme pysyvät kilpailutusrajojen alapuolella."
                imagePosition="left"
            />
        </>
    );
};

export default Benefits;