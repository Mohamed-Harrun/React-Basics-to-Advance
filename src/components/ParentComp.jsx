import React from 'react'
import { ChildComp } from './ChildComp'

export const ParentComp = () => {
  return (
    <div>
        <h1> Hi,Hello </h1>
        <ChildComp name="Harrun" age={21}/>;
    </div>
  )
}
