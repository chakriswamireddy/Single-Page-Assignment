import React from 'react'

function Navbar() {
    return (
        <div>

            <header class="bg-transparent">
                <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div class="flex h-16 items-center justify-between">
                        <div class="flex-1 md:flex md:items-center md:gap-12">
                            <a class="block text-teal-600" href="#">
                                <img src='./icon.png' />

                            </a>
                        </div>

                        <div class="md:flex md:items-center md:gap-12">
                            <nav aria-label="Global" class="hidden md:block">
                                <ul class="flex items-center gap-6 text-sm">
                                    <li>
                                        <a class="text-gray-500 transition hover:text-gray-500/75" href="#"> Amenities </a>
                                    </li>
                                    <li>
                                        <a class="text-gray-500 transition hover:text-gray-500/75" href="#"> Home </a>
                                    </li>


                                    <li>
                                        <a class="text-gray-500 transition hover:text-gray-500/75" href="#"> Floor Plans </a>
                                    </li>

                                    <li>
                                        <a class="text-gray-500 transition hover:text-gray-500/75" href="#"> Contact Us </a>
                                    </li>


                                </ul>
                            </nav>

                        </div>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Navbar