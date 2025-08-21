import React from 'react';
import Card from '../components/Card/Card';
import cardsData from '../data/cardsData';
import styles from './CardsList.module.css';

export default function CardsList() {
  return (
    <section className={styles.cardsList}>
      {cardsData.map(card => (
        <Card key={card.id} {...card} />
      ))}
    </section>
  );
}