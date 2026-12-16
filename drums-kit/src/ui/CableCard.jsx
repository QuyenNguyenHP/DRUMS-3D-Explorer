import { plainCable } from '../data/story.js'

// plain cable card shown in the side panel when a cable is clicked
export default function CableCard({ cable, modelId }) {
  const p = plainCable(modelId, cable)
  return (
    <div className="sim">
      <div className="sim-head"><span className="dot" />{p.name}</div>
      <div className="end">{p.text}</div>
    </div>
  )
}
