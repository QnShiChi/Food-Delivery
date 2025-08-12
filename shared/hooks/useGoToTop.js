import { useState, useEffect } from "react";

const useGoToTop = () => {
    const [goToTop, setGoToTop] = useState(false);

    useEffect(() => {
        const calculateScrollTop = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            scrollTop >= 800 ? setGoToTop(true) : setGoToTop(false);
        };

        document.addEventListener("scroll", calculateScrollTop);

        return () => document.removeEventListener("scroll", calculateScrollTop);
    }, []);

    const handleGoToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return { goToTop, handleGoToTop }
}

export default useGoToTop