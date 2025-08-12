import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const getListProducts = (url = 'http://localhost:4000') => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [list, setList] = useState([]);

    const fetchList = async () => {
        const response = await axios.get(`${url}/api/food/list`);
        if (response.data.success) {
            setList(response.data.data);
        } else {
            toast.error("Error");
        }
    };

    return { list, fetchList }
}


export default getListProducts