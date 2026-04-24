import React from 'react'
import { OrganizationList } from '@clerk/nextjs'

function page() {
  return (
    <div className='flex min-h-screen w-full items-center justify-center bg-background'>
        <OrganizationList
        afterCreateOrganizationUrl="/"
        afterSelectOrganizationUrl="/"
        appearance={{
            elements: {
                rootBox:"mx-auto",
            }
        }}
        />
    </div>
  )
}

export default page