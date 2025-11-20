import { useState, useEffect } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  // Keyboard navigation support (Space bar to toggle)
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        toggleAnimation()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [isAnimating])

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        role="img"
        aria-label="A cute orange cat dancing with animations"
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>
      <button
        className="control-button"
        onClick={toggleAnimation}
        aria-label={isAnimating ? 'Stop the cat dancing animation' : 'Start the cat dancing animation'}
        aria-pressed={isAnimating}
      >
        {isAnimating ? 'Stop Dancing' : 'Start Dancing'}
      </button>
      <p className="keyboard-hint">
        Press <kbd>Space</kbd> to toggle animation
      </p>
    </div>
  )
}

export default DancingCat
