import React from 'react'

export default function StatusRow({ label, value }) {
  return <div><dt>{label}</dt><dd>{value}</dd></div>
}
