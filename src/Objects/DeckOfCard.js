import { ref } from 'vue'

export function useDeck() {
  const suits = ['♦', '♣', '♥', '♠']
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

  const cards = ref(generateDeck())

  function generateDeck() {
    return suits.flatMap((suit) => ranks.map((rank) => ({ suit, rank })))
  }

  function shuffle() {
    for (let i = cards.value.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[cards.value[i], cards.value[j]] = [cards.value[j], cards.value[i]]
    }
  }

  function compare(suit, rank, othersuit, otherrank) {
    if (suit.indexOf(suit) > suit.indexOf(othersuit)) {
      return 1
    } else if (suit.indexOf(suit) < suit.indexOf(othersuit)) {
      return -1
    }
    if (rank.indexOf(rank) > rank.indexOf(otherrank)) {
      return 1
    } else if (rank.indexOf(rank) < rank.indexOf(otherrank)) {
      return -1
    }
    return 0
  }

  function drawCard() {
    return cards.value.pop()
  }

  function destroyRank(rank) {
    for (let i = cards.value.length - 1; i >= 0; i--) {
      //remove em backwards due to removing will mess up stuffs if remove em fowards, etc skip some cards
      if (cards.value[i].rank === rank) {
        cards.value.splice(i, 1)
      }
    }
  }

  return { cards, shuffle, drawCard, compare, destroyRank }
}
