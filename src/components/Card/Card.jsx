import React, { useState } from 'react';
import styles from './Card.module.css';

export default function Card({ title, text, image, icon, isImageRight }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleColors = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <article 
      className={styles.card} 
      style={{ 
        backgroundColor: isFlipped ? '#FBE8A6' : '#D2FDFF', 
        color: isFlipped ? '#330033' : '#212121' 
      }}
    >
      {isImageRight ? (
        <>
          <div className={styles.body}>
            <header className={styles.header}>
              <img
                className={styles.icon}
                src={icon}
                alt=""
                width="35"
                height="35"
              />
              <h2 className={styles.title}>{title}</h2>
            </header>
            <p className={styles.text}>{text}</p>
            <button 
              className={styles.button} 
              onClick={toggleColors}
              style={{
                background: isFlipped ? '#D2FDFF' : '#FBE8A6',
                color: isFlipped ? '#212121' : '#330033'
              }}
            >
              Узнать больше
            </button>
          </div>
          <img
            className={styles.image}
            src={image}
            alt={title}
          />
        </>
      ) : (
        <>
          <img
            className={styles.image}
            src={image}
            alt={title}
          />
          <div className={styles.body}>
            <header className={styles.header}>
              <img
                className={styles.icon}
                src={icon}
                alt=""
                width="35"
                height="35"
              />
              <h2 className={styles.title}>{title}</h2>
            </header>
            <p className={styles.text}>{text}</p>
            <button 
              className={styles.button} 
              onClick={toggleColors}
              style={{
                background: isFlipped ? '#D2FDFF' : '#FBE8A6',
                color: isFlipped ? '#212121' : '#330033'
              }}
            >
              Узнать больше
            </button>
          </div>
        </>
      )}
    </article>
  );
}