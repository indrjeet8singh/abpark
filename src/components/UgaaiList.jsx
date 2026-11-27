
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

import {
  Container,
  Card,
  Table,
  Form,
  Button,
  Row,
  Col,
  Badge,
  Modal,
  Spinner,
  Alert,
} from "react-bootstrap";

import { toast } from "react-toastify";
import { FaEdit, FaTrash, FaPrint, FaSync } from "react-icons/fa";
import { useReactToPrint } from "react-to-print";

const API_URL = "https://ambedkar-backend.onrender.com/api/ugaai";

const UgaaiList = () => {
  const currentYear = new Date().getFullYear();

  const printRef = useRef();

  const [ugaaiData, setUgaaiData] = useState([]);
  const [availableYears, setAvailableYears] = useState([]);

  const [selectedYear, setSelectedYear] = useState(currentYear);

  const [loading, setLoading] = useState(false);
  const [yearsLoading, setYearsLoading] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [editData, setEditData] = useState({
    _id: "",
    date: "",
    name: "",
    fname: "",
    amount: "",
    remark: "",
    status: "active",
    year: currentYear,
  });

  // ==========================================
  // GET YEARS
  // ==========================================

  const fetchYears = async () => {
    try {
      setYearsLoading(true);

      const response = await axios.get(`${API_URL}/years`);

      const years = response.data?.data || [];

      setAvailableYears(years);

      // अगर current year मौजूद है
      if (years.includes(currentYear)) {
        setSelectedYear(currentYear);
      } else if (years.length > 0) {
        setSelectedYear(years[0]);
      }
    } catch (error) {
      console.error("Fetch Years Error:", error);

      toast.error(
        error.response?.data?.message || "Years load नहीं हो सके"
      );
    } finally {
      setYearsLoading(false);
    }
  };

  // ==========================================
  // GET UGAI LIST BY YEAR
  // ==========================================

  const fetchUgaai = async (year = selectedYear) => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${API_URL}?year=${Number(year)}`
      );

      setUgaaiData(response.data?.data || []);
    } catch (error) {
      console.error("Fetch Ugaai Error:", error);
