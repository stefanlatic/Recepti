import { useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import styles from "./ProfilePage.module.css"

function ProfilePage() {
    const { recepti, dispatch } = useOutletContext()
    const { id } = useParams();
    const [user, setUser] = useState('')
    const [text, setText] = useState('')

    const current = recepti.find(r => r.id === id)


    return (
        <div className={styles.profile}>
            <Link to="/">BACK</Link>
            <header>
                <h2 className={styles.recipeTitle}>{current.title}</h2>
            </header>
            <main>
                <p>{current.description}</p>
                <h3>Sastojci</h3>
                <ul>
                    {current.ingredients.map((ing, i) => {
                        return <li key={i}>{ing}</li>
                    })}
                </ul>
                <h2>Koraci</h2>
                <ol>
                    {current.steps.map((s, i) => {
                        return <li key={i}>{s}</li>
                    })}
                </ol>
            </main>
            <section>
                <button onClick={() => dispatch({ type: "UPDATE_LIKES", payload: { id } })} className={`${styles.btn} ${current.liked ? styles.active : ""}`}>Likes: {current.likes}</button>
                <button onClick={() => dispatch({ type: "UPDATE_DISLIKES", payload: { id } })} className={`${styles.btn} ${current.disliked ? styles.active : ""}`}>Dislikes: {current.dislikes}</button>
            </section>
            <section>
                <h2>Komentari</h2>
                <div className={styles.commentInputs}>
                    <form onSubmit={(e) => {e.preventDefault();  dispatch({ type: "ADD_COMMENT", payload: {id,user,text}}); setUser(""); setText(""); }}>
                        <input value={user} onChange={e => setUser(e.target.value)} type="text" placeholder='Vase ime' /> <br />
                        <input value={text} onChange={e => setText(e.target.value)} type="text" placeholder='Komentar' /> <br />
                        <input className={styles.saveComment} type="submit" value="Sacuvaj komentar" />
                    </form>
                </div>
                {current.comments.map(c => (
                    <div key={c.id} className={styles.comment}>
                        <h4>{c.user}</h4>
                        <p>{c.text}</p>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default ProfilePage