export default function Background() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="bg-glow absolute inset-0" />
      <div className="bg-grid-wrap absolute inset-x-0 bottom-0 h-[50vh]">
        <div className="bg-grid" />
      </div>
      <div className="bg-scanlines absolute inset-0" />
    </div>
  )
}