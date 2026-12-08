import { Link, useLocation, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { Menu, X } from "lucide-react";

import { AnimatePresence, motion } from "motion/react";


const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [pendingSection, setPendingSection] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();


    // NAVIGATION LINKS

    const links = [
        { name: "Universe", href: "universe" },
        { name: "Movies", href: "movies" },
        { name: "Characters", href: "characters", route: true },
        { name: "Multiverse", href: "multiverse" },
        { name: "Doomsday", href: "doomsday" },
    ];


    // HANDLE SECTION NAVIGATION

    const handleNavigation = (section) => {

        setMenuOpen(false);

        if (location.pathname !== "/") {

            setPendingSection(section);

            navigate("/");

            return;

        }

        document.getElementById(section)?.scrollIntoView({
            behavior: "smooth"
        });

    };


    // HANDLE NAVIGATION AFTER ROUTE CHANGE

    useEffect(() => {

        if (location.pathname === "/" && pendingSection) {

            const timer = setTimeout(() => {

                document.getElementById(pendingSection)?.scrollIntoView({
                    behavior: "smooth"
                });

                setPendingSection(null);

            }, 150);

            return () => clearTimeout(timer);

        }

    }, [location.pathname, pendingSection]);


    return (

        <nav className="absolute top-0 left-0 z-50
        flex h-[85px] w-full items-center
        justify-between bg-gradient-to-b
        from-black/70 to-transparent
        px-[7%] max-md:h-[70px] max-md:px-[6%]">


            {/* LOGO */}

            <Link
                to="/"
                onClick={() => {
                    setMenuOpen(false);
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                }}
                className="bg-[#A71925] px-2
                text-[28px] font-extrabold
                tracking-[-1px] text-white"
            >

                MARVEL<span className="text-[#D5AC63]">.</span>

            </Link>


            {/* DESKTOP NAVIGATION */}

            <div className="flex gap-[35px] max-md:hidden">

                {links.map((link) => (

                    link.route ? (

                        <Link
                            key={link.name}
                            to="/characters"
                            className="text-xs uppercase
                            text-[#ccc] transition-colors
                            duration-300 hover:text-[#D5AC63]"
                        >

                            {link.name}

                        </Link>

                    ) : (

                        <button
                            key={link.name}
                            onClick={() => handleNavigation(link.href)}
                            className="cursor-pointer text-xs
                            uppercase text-[#ccc]
                            transition-colors duration-300
                            hover:text-[#D5AC63]"
                        >

                            {link.name}

                        </button>

                    )

                ))}

            </div>


            {/* MOBILE MENU BUTTON */}

            <button

                className="hidden cursor-pointer
                bg-transparent text-white max-md:block"

                onClick={() => setMenuOpen(!menuOpen)}

                aria-label="Toggle navigation menu"

            >

                {menuOpen ? <X size={25} /> : <Menu size={25} />}

            </button>


            {/* MOBILE SIDEBAR */}

            <AnimatePresence>

                {menuOpen && (

                    <motion.div

                        initial={{ opacity: 0, x: 40 }}

                        animate={{ opacity: 1, x: 0 }}

                        exit={{ opacity: 0, x: 40 }}

                        transition={{ duration: 0.3 }}

                        className="absolute top-[85px] right-0
                        flex w-[min(320px,85vw)] flex-col
                        gap-[25px] border border-[#292D38]
                        bg-[#11141C] p-[35px]
                        max-md:top-[70px]"

                    >

                        {links.map((link) => (

                            link.route ? (

                                <Link
                                    key={link.name}
                                    to="/characters"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm uppercase
                                    text-white transition-colors
                                    hover:text-[#D5AC63]"
                                >

                                    {link.name}

                                </Link>

                            ) : (

                                <button

                                    key={link.name}

                                    onClick={() => handleNavigation(link.href)}

                                    className="text-left text-sm
                                    uppercase text-white
                                    transition-colors
                                    hover:text-[#D5AC63]"

                                >

                                    {link.name}

                                </button>

                            )

                        ))}

                    </motion.div>

                )}

            </AnimatePresence>

        </nav>

    );

};

export default Navbar;