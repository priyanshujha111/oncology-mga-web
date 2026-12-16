import { useSyncExternalStore } from 'react'
import { isOfferActive } from '../config/christmasOffer.js'

const subscribe = () => () => {}
const notInPrerender = () => false

// Whether to show the Christmas offer in the page itself. Always false in the prerendered HTML and while
// React takes that HTML over: a page built before the offer ended would otherwise keep showing it
// afterwards, and would not match what the browser renders.
export default function useOfferActive() {
  return useSyncExternalStore(subscribe, isOfferActive, notInPrerender)
}
