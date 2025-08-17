import React from 'react'
export default function Section({id,active,children}){
  return <section id={id} className={'page'+(active?' active':'')}>{children}</section>
}
