import React from 'react'
import { useOutletContext } from 'react-router-dom'
import styles from "./HomePage.module.css"
import { Link } from 'react-router-dom';
import { MdAvTimer } from "react-icons/md";
import Navbar from '../../components/Navbar';
import { useState } from 'react';

function HomePage() {

    const { recepti } = useOutletContext();
    const [search, setSearch] = useState("");
    const query = search.toLowerCase();

    const getScore = (title, query) => {
        if (!query) return 0;
        const words = title.toLowerCase().split(" ");
        // 1. prva reč ima to slovo
        if (words[0].startsWith(query)) {
            return 2;
        }
        // 2. bilo koja druga reč ima to slovo
        if (words.some(word => word.startsWith(query))) {
            return 1;
        }
        // 3. samo sadrži to slovo
        if (title.toLowerCase().includes(query)) {
            return 0;
        }
        return -1;
    };
    const filteredRecipes = recepti
        .filter((r) => r.title.toLowerCase().includes(query))
        .sort( (a, b) =>  getScore(b.title, query) - getScore(a.title, query));
    return (
        <div>
            < Navbar search={search} setSearch={setSearch} />
            {filteredRecipes.map(r => (
                <Link to={`/profile/${r.id}`}>
                    <div key={r.id} className={styles.card}>
                        <h2>{r.title}</h2>
                        <MdAvTimer /> {r.prepTime}
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default HomePage