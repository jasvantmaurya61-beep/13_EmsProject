import React from 'react'
import Navbar from '../navbar/Navbar'
import ShowEmp from '../showEmp/ShowEmp'
import Footer from '../footer/Footer'

export default function Home() {
    return (
        <div>
            {/* navbar/header */}
            <Navbar />
            {/* main */}
            <ShowEmp />
            {/* footer */}
            <Footer />
        </div>
    )
}
