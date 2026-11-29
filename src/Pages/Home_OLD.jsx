import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Button } from "../components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import fs from "fs";

const genres = [
  {
    name: "Landscape",
    desc: "Vast vistas, mountains, and nature's beauty.",
    folder: "landscape"
  },
  {
    name: "Portrait",
    desc: "Expressive faces and personalities.",
    folder: "portrait"
  },
  {
    name: "Macro",
    desc: "Tiny wonders and close-up details.",
    folder: "macro"
  },
  {
    name: "NightScape",
    desc: "Stars, city lights, and the magic of night.",
    folder: "nightscape"
  },
  {
    name: "Street",
    desc: "Candid moments and urban stories.",
    folder: "street"
  }
];
    </Link>
  );
}
export default function Home() {
  return (
    <section className="bg-brand-dark min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="mt-16 mb-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-brand-accent">SenPicta Visuals</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-brand-accent-light">Stories in Lights and Shadows</h2>
        <p className="text-brand-primary mb-8 max-w-2xl mx-auto">
          Welcome Beautiful! I am Sudip Sen and I am passionate about Landscape, Portrait, Macro, NightScape, and Street Photography. Explore my work, share it with others if you enjoyed it, and <b>help me grow as an artist</b>.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
          <Link to={createPageUrl("Portfolio")}> <Button>View Portfolio <ArrowRight className="inline ml-2 w-4 h-4" /></Button> </Link>
          <Link to={createPageUrl("Contact")}> <Button className="bg-brand-accent text-brand-dark hover:bg-brand-accent-light">Contact Me</Button> </Link>
        </div>
      </div>
      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-4 text-brand-accent">Genres I Love</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {genres.map((genre, idx) => (
            <GenreTile key={idx} genre={genre} />
          ))}
        </div>
      </div>
    </section>
  );
}