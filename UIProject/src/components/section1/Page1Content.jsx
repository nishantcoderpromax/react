import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='py-3 px-18 h-[90vh]  flex gap-40 items-center'>
        <LeftContent></LeftContent>
        <RightContent users={props.users}></RightContent>
      
    </div>
  )
}

export default Page1Content
