// import React, { useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Form,
//   Button,
//   Alert,
// } from "react-bootstrap";
// import { FaInstagram,FaYoutube,FaFacebook  } from "react-icons/fa";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Contact Form Data:", formData);

//     setSubmitted(true);

//     setFormData({
//       name: "",
//       mobile: "",
//       email: "",
//       subject: "",
//       message: "",
//     });

//     setTimeout(() => {
//       setSubmitted(false);
//     }, 5000);
//   };

//   return (
//     <div className="bg-light">
//       {/* ================= HERO ================= */}

//       <section className="bg-dark text-white py-5">
//         <Container>
//           <Row className="align-items-center">
//             <Col lg={8}>
//               <span className="badge bg-warning text-dark px-3 py-2 mb-3">
//                 अम्बेडकर पार्क
//               </span>

//               <h1 className="display-4 fw-bold">
//                 हमसे <span className="text-warning">संपर्क करें</span>
//               </h1>

//               <p className="lead mb-0">
//                 अम्बेडकर पार्क से संबंधित किसी भी जानकारी, सुझाव अथवा कार्यक्रम
//                 के संबंध में हमसे संपर्क करें।
//               </p>
//             </Col>

//             <Col lg={4} className="text-lg-end mt-4 mt-lg-0">
//               <div className="display-1">📞</div>
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* ================= CONTACT SECTION ================= */}

//       <section className="py-5">
//         <Container>
//           <Row className="g-4">
//             {/* ================= CONTACT INFO ================= */}

//             <Col lg={5}>
//               <div className="mb-4">
//                 <span className="badge bg-primary px-3 py-2 mb-3">
//                   संपर्क जानकारी
//                 </span>

//                 <h2 className="fw-bold">
//                   आइए <span className="text-primary">जुड़ें</span>
//                 </h2>

//                 <p className="text-muted">
//                   अम्बेडकर पार्क ग्राम गंगाचौली में स्थित है। पार्क से संबंधित
//                   जानकारी एवं सुझाव के लिए आप हमसे संपर्क कर सकते हैं।
//                 </p>
//               </div>

//               {/* Address */}

//               <Card className="border-0 shadow-sm rounded-4 mb-3">
//                 <Card.Body className="p-4">
//                   <div className="d-flex">
//                     <div
//                       className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
//                       style={{
//                         minWidth: "55px",
//                         height: "55px",
//                         fontSize: "25px",
//                       }}
//                     >
//                       📍
//                     </div>

//                     <div>
//                       <h5 className="fw-bold mb-1">पता</h5>

//                       <p className="text-muted mb-0">
//                         अम्बेडकर पार्क
//                         <br />
//                         ग्राम गंगाचौली
//                         <br />
//                         तहसील हसनपुर
//                         <br />
//                         जिला अमरोहा, उत्तर प्रदेश
//                       </p>
//                     </div>
//                   </div>
//                 </Card.Body>
//               </Card>

//               {/* Phone */}

//               <Card className="border-0 shadow-sm rounded-4 mb-3">
//                 <Card.Body className="p-4">
//                   <div className="d-flex align-items-center">
//                     <div
//                       className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
//                       style={{
//                         minWidth: "55px",
//                         height: "55px",
//                         fontSize: "25px",
//                       }}
//                     >
//                       📞
//                     </div>

//                     <div>
//                       <h5 className="fw-bold mb-1">फोन</h5>

//                       <p className="text-muted mb-0">+91 9756030996</p>
//                     </div>
//                   </div>
//                 </Card.Body>
//               </Card>

//               {/* Email */}

//               <Card className="border-0 shadow-sm rounded-4 mb-3">
//                 <Card.Body className="p-4">
//                   <div className="d-flex align-items-center">
//                     <div
//                       className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
//                       style={{
//                         minWidth: "55px",
//                         height: "55px",
//                         fontSize: "25px",
//                       }}
//                     >
//                       ✉️
//                     </div>

//                     <div>
//                       <h5 className="fw-bold mb-1">ईमेल</h5>

//                       <p className="text-muted mb-0">dr.brassamiti@email.com</p>
//                     </div>
//                   </div>
//                 </Card.Body>
//               </Card>

//               {/* Social */}

//               <div className="mt-4">
//                 <h5 className="fw-bold mb-3">सोशल मीडिया</h5>

//                 <div className="d-flex gap-2">
//                   <Button
//                     variant="primary" to="https://www.facebook.com/share/1CFatXKJbT/"
//                     className="rounded-circle"
//                     style={{ width: "45px", height: "45px" }}
//                   >
//                     FaFacebook 
//                   </Button>

//                   <Button
//                     variant="danger" to="https://youtube.com/@ambedkarparkgangacholi?si=sqCqW19W-w21exYE"
//                     className="rounded-circle"
//                     style={{ width: "45px", height: "45px" }}
//                   >
//                     <FaYoutube />
//                   </Button>

//                   <Button
//                     variant="dark"
//                     className="rounded-circle"
//                     style={{ width: "45px", height: "45px" }}
//                   >
//                     X
//                   </Button>

//                   <Button
//                     variant="success" to="https://www.instagram.com/ambedkar_park_gangacholi?gwpx=MTRmdWNlOGY0b2R6N"
//                     className="rounded-circle"
//                     style={{ width: "45px", height: "45px" }}
//                   >
//                     <FaInstagram/>
//                   </Button>
//                 </div>
//               </div>
//             </Col>

//             {/* ================= CONTACT FORM ================= */}

//             <Col lg={7}>
//               <Card className="border-0 shadow rounded-4">
//                 <Card.Body className="p-4 p-md-5">
//                   <div className="mb-4">
//                     <h3 className="fw-bold">अपना संदेश भेजें</h3>

//                     <p className="text-muted">
//                       नीचे दिया गया फॉर्म भरकर हमें अपना संदेश भेजें।
//                     </p>
//                   </div>

//                   {submitted && (
//                     <Alert variant="success" className="rounded-3">
//                       ✅ आपका संदेश सफलतापूर्वक भेज दिया गया है।
//                     </Alert>
//                   )}

//                   <Form onSubmit={handleSubmit}>
//                     {/* Name + Mobile */}

//                     <Row>
//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="fw-semibold">
//                             आपका नाम
//                           </Form.Label>

//                           <Form.Control
//                             type="text"
//                             name="name"
//                             value={formData.name}
//                             onChange={handleChange}
//                             placeholder="अपना नाम लिखें"
//                             required
//                             className="py-2"
//                           />
//                         </Form.Group>
//                       </Col>

//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="fw-semibold">
//                             मोबाइल नंबर
//                           </Form.Label>

//                           <Form.Control
//                             type="tel"
//                             name="mobile"
//                             value={formData.mobile}
//                             onChange={handleChange}
//                             placeholder="मोबाइल नंबर"
//                             required
//                             className="py-2"
//                           />
//                         </Form.Group>
//                       </Col>
//                     </Row>

//                     {/* Email + Subject */}

//                     <Row>
//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="fw-semibold">ईमेल</Form.Label>

//                           <Form.Control
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             placeholder="example@gmail.com"
//                             className="py-2"
//                           />
//                         </Form.Group>
//                       </Col>

//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="fw-semibold">विषय</Form.Label>

//                           <Form.Select
//                             name="subject"
//                             value={formData.subject}
//                             onChange={handleChange}
//                             className="py-2"
//                             required
//                           >
//                             <option value="">विषय चुनें</option>

//                             <option value="कार्यक्रम">
//                               कार्यक्रम से संबंधित
//                             </option>

//                             <option value="सुझाव">सुझाव</option>

//                             <option value="शिकायत">शिकायत</option>

//                             <option value="अन्य">अन्य</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                     </Row>

//                     {/* Message */}

//                     <Form.Group className="mb-4">
//                       <Form.Label className="fw-semibold">
//                         आपका संदेश
//                       </Form.Label>

//                       <Form.Control
//                         as="textarea"
//                         rows={6}
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         placeholder="अपना संदेश लिखें..."
//                         required
//                       />
//                     </Form.Group>

//                     <Button
//                       type="submit"
//                       variant="primary"
//                       size="lg"
//                       className="w-100 fw-bold"
//                     >
//                       संदेश भेजें →
//                     </Button>
//                   </Form>
//                 </Card.Body>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* ================= MAP / LOCATION ================= */}

//       <section className="pb-5">
//         <Container>
//           <Card className="border-0 shadow rounded-4 overflow-hidden">
//             <Card.Body className="p-0">
//               <div
//                 className="bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center text-center"
//                 style={{ minHeight: "300px" }}
//               >
//                 <div>
//                   <div className="display-3 mb-3">📍</div>

//                   <h3 className="fw-bold">अम्बेडकर पार्क</h3>

//                   <p className="text-muted">
//                     ग्राम गंगाचौली, तहसील हसनपुर, जिला अमरोहा, उत्तर प्रदेश
//                   </p>

//                   <Button
//                     variant="primary"
//                     href="https://maps.app.goo.gl/NhUN6ScQTva2w5da7"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Google Maps पर देखें
//                   </Button>
//                 </div>
//               </div>
//             </Card.Body>
//           </Card>
//         </Container>
//       </section>

//       {/* ================= FOOTER MESSAGE ================= */}

//       <section className="bg-primary text-white py-5">
//         <Container>
//           <Row className="align-items-center">
//             <Col md={8}>
//               <h3 className="fw-bold">आपका सुझाव हमारे लिए महत्वपूर्ण है।</h3>

//               <p className="mb-0">
//                 आइए मिलकर शिक्षा, समानता, सामाजिक न्याय और भाईचारे के मूल्यों को
//                 आगे बढ़ाएं।
//               </p>
//             </Col>

//             <Col md={4} className="text-md-end mt-3 mt-md-0">
//               <span className="fs-1">⚖️ 📚 🤝 🇮🇳</span>
//             </Col>
//           </Row>
//         </Container>
//       </section>
//     </div>
//   );
// };

// export default Contact;



import React, { useState } from "react";

import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";

import {
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setError("");

    // Mobile validation
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(formData.mobile)) {
      setError("कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।");
      return;
    }

    if (formData.name.trim().length < 2) {
      setError("कृपया अपना सही नाम दर्ज करें।");
      return;
    }

    if (formData.message.trim().length < 5) {
      setError("कृपया कम से कम 5 अक्षरों का संदेश लिखें।");
      return;
    }

    setLoading(true);

    try {
      // अभी यह frontend-only submission है।
      // Backend API जुड़ने पर यहां axios POST request लगाएं।

      console.log("Contact Form Data:", {
        ...formData,
        name: formData.name.trim(),
        message: formData.message.trim(),
      });

      setSubmitted(true);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      console.error("Contact Form Error:", err);
      setError("संदेश भेजने में समस्या हुई। कृपया दोबारा प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light">

      {/* ================= HERO SECTION ================= */}

      <section className="bg-dark text-white py-5">
        <Container>
          <Row className="align-items-center">

            <Col lg={8}>
              <span className="badge bg-warning text-dark px-3 py-2 mb-3">
                अम्बेडकर पार्क
              </span>

              <h1 className="display-4 fw-bold">
                हमसे <span className="text-warning">संपर्क करें</span>
              </h1>

              <p className="lead mb-0">
                अम्बेडकर पार्क से संबंधित किसी भी जानकारी, सुझाव अथवा
                कार्यक्रम के संबंध में हमसे संपर्क करें।
              </p>
            </Col>

            <Col lg={4} className="text-lg-end mt-4 mt-lg-0">
              <div className="display-1">📞</div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="py-5">
        <Container>

          <Row className="g-4">

            {/* ================= CONTACT INFORMATION ================= */}

            <Col lg={5}>

              <div className="mb-4">

                <span className="badge bg-primary px-3 py-2 mb-3">
                  संपर्क जानकारी
                </span>

                <h2 className="fw-bold">
                  आइए <span className="text-primary">जुड़ें</span>
                </h2>

                <p className="text-muted">
                  अम्बेडकर पार्क ग्राम गंगाचौली में स्थित है।
                  पार्क से संबंधित जानकारी एवं सुझाव के लिए
                  आप हमसे संपर्क कर सकते हैं।
                </p>

              </div>

              {/* ADDRESS */}

              <Card className="border-0 shadow-sm rounded-4 mb-3">
                <Card.Body className="p-4">

                  <div className="d-flex align-items-center">

                    <div
                      className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        minWidth: "55px",
                        height: "55px",
                        fontSize: "24px",
                      }}
                    >
                      <FaMapMarkerAlt className="text-primary" />
                    </div>

                    <div>
                      <h5 className="fw-bold mb-1">पता</h5>

                      <p className="text-muted mb-0">
                        अम्बेडकर पार्क
                        <br />
                        ग्राम गंगाचौली
                        <br />
                        तहसील हसनपुर
                        <br />
                        जिला अमरोहा, उत्तर प्रदेश
                      </p>
                    </div>

                  </div>

                </Card.Body>
              </Card>

              {/* PHONE */}

              <Card className="border-0 shadow-sm rounded-4 mb-3">
                <Card.Body className="p-4">

                  <div className="d-flex align-items-center">

                    <div
                      className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        minWidth: "55px",
                        height: "55px",
                        fontSize: "24px",
                      }}
                    >
                      <FaPhone className="text-success" />
                    </div>

                    <div>
                      <h5 className="fw-bold mb-1">फोन</h5>

                      <a
                        href="tel:+919756030996"
                        className="text-muted text-decoration-none"
                      >
                        +91 9756030996
                      </a>
                    </div>

                  </div>

                </Card.Body>
              </Card>

              {/* EMAIL */}

              <Card className="border-0 shadow-sm rounded-4 mb-3">
                <Card.Body className="p-4">

                  <div className="d-flex align-items-center">

                    <div
                      className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        minWidth: "55px",
                        height: "55px",
                        fontSize: "24px",
                      }}
                    >
                      <FaEnvelope className="text-danger" />
                    </div>

                    <div>
                      <h5 className="fw-bold mb-1">ईमेल</h5>

                      <a
                        href="mailto:dr.brassamiti@email.com"
                        className="text-muted text-decoration-none"
                      >
                        dr.brassamiti@email.com
                      </a>
                    </div>

                  </div>

                </Card.Body>
              </Card>

              {/* SOCIAL MEDIA */}

              <div className="mt-4">

                <h5 className="fw-bold mb-3">
                  सोशल मीडिया
                </h5>

                <div className="d-flex gap-3 flex-wrap">

                  <a
                    href="https://www.facebook.com/share/1CFatXKJbT/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "46px", height: "46px" }}
                  >
                    <FaFacebook size={21} />
                  </a>

                  <a
                    href="https://youtube.com/@ambedkarparkgangacholi?si=sqCqW19W-w21exYE"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "46px", height: "46px" }}
                  >
                    <FaYoutube size={21} />
                  </a>

                  <a
                    href="https://x.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="btn btn-dark rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "46px", height: "46px" }}
                  >
                    <FaXTwitter size={19} />
                  </a>

                  <a
                    href="https://www.instagram.com/ambedkar_park_gangacholi?gwpx=MTRmdWNlOGY0b2R6N"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="btn btn-success rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "46px", height: "46px" }}
                  >
                    <FaInstagram size={21} />
                  </a>

                </div>

              </div>

            </Col>

            {/* ================= CONTACT FORM ================= */}

            <Col lg={7}>

              <Card className="border-0 shadow rounded-4">

                <Card.Body className="p-4 p-md-5">

                  <div className="mb-4">

                    <h3 className="fw-bold">
                      अपना संदेश भेजें
                    </h3>

                    <p className="text-muted">
                      नीचे दिया गया फॉर्म भरकर हमें अपना संदेश भेजें।
                    </p>

                  </div>

                  {/* SUCCESS MESSAGE */}

                  {submitted && (
                    <Alert
                      variant="success"
                      className="rounded-3"
                      dismissible
                      onClose={() => setSubmitted(false)}
                    >
                      <strong>✓ धन्यवाद!</strong>
                      <br />
                      आपका संदेश सफलतापूर्वक प्राप्त हो गया है।
                    </Alert>
                  )}

                  {/* ERROR MESSAGE */}

                  {error && (
                    <Alert
                      variant="danger"
                      className="rounded-3"
                      dismissible
                      onClose={() => setError("")}
                    >
                      {error}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>

                    {/* NAME + MOBILE */}

                    <Row>

                      <Col md={6}>

                        <Form.Group className="mb-3">

                          <Form.Label className="fw-semibold">
                            आपका नाम *
                          </Form.Label>

                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="अपना नाम लिखें"
                            minLength={2}
                            maxLength={60}
                            required
                            className="py-2"
                          />

                        </Form.Group>

                      </Col>

                      <Col md={6}>

                        <Form.Group className="mb-3">

                          <Form.Label className="fw-semibold">
                            मोबाइल नंबर *
                          </Form.Label>

                          <Form.Control
                            type="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={(e) => {
                              const value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 10);

                              setFormData((prev) => ({
                                ...prev,
                                mobile: value,
                              }));

                              setError("");
                            }}
                            placeholder="10 अंकों का मोबाइल नंबर"
                            maxLength={10}
                            required
                            className="py-2"
                          />

                        </Form.Group>

                      </Col>

                    </Row>

                    {/* EMAIL + SUBJECT */}

                    <Row>

                      <Col md={6}>

                        <Form.Group className="mb-3">

                          <Form.Label className="fw-semibold">
                            ईमेल
                          </Form.Label>

                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@gmail.com"
                            maxLength={100}
                            className="py-2"
                          />

                        </Form.Group>

                      </Col>

                      <Col md={6}>

                        <Form.Group className="mb-3">

                          <Form.Label className="fw-semibold">
                            विषय *
                          </Form.Label>

                          <Form.Select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="py-2"
                            required
                          >

                            <option value="">
                              विषय चुनें
                            </option>

                            <option value="कार्यक्रम">
                              कार्यक्रम से संबंधित
                            </option>

                            <option value="सुझाव">
                              सुझाव
                            </option>

                            <option value="शिकायत">
                              शिकायत
                            </option>

                            <option value="अन्य">
                              अन्य
                            </option>

                          </Form.Select>

                        </Form.Group>

                      </Col>

                    </Row>

                    {/* MESSAGE */}

                    <Form.Group className="mb-4">

                      <Form.Label className="fw-semibold">
                        आपका संदेश *
                      </Form.Label>

                      <Form.Control
                        as="textarea"
                        rows={6}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="अपना संदेश लिखें..."
                        minLength={5}
                        maxLength={2000}
                        required
                      />

                      <div className="text-end text-muted small mt-1">
                        {formData.message.length}/2000
                      </div>

                    </Form.Group>

                    {/* SUBMIT BUTTON */}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-100 fw-bold py-3"
                      disabled={loading}
                    >

                      {loading ? (
                        <>
                          <Spinner
                            animation="border"
                            size="sm"
                            className="me-2"
                          />
                          कृपया प्रतीक्षा करें...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="me-2" />
                          संदेश भेजें
                        </>
                      )}

                    </Button>

                    <p className="text-muted small text-center mt-3 mb-0">
                      * चिह्न वाले सभी फ़ील्ड भरना अनिवार्य है।
                    </p>

                  </Form>

                </Card.Body>

              </Card>

            </Col>

          </Row>

        </Container>
      </section>

      {/* ================= MAP / LOCATION ================= */}

      <section className="pb-5">

        <Container>

          <Card className="border-0 shadow rounded-4 overflow-hidden">

            <Card.Body className="p-0">

              <div
                className="bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center text-center p-4"
                style={{ minHeight: "300px" }}
              >

                <div>

                  <div className="display-3 mb-3 text-primary">
                    <FaMapMarkerAlt />
                  </div>

                  <h3 className="fw-bold">
                    अम्बेडकर पार्क
                  </h3>

                  <p className="text-muted">
                    ग्राम गंगाचौली, तहसील हसनपुर,
                    जिला अमरोहा, उत्तर प्रदेश
                  </p>

                  <Button
                    variant="primary"
                    href="https://maps.app.goo.gl/NhUN6ScQTva2w5da7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaMapMarkerAlt className="me-2" />
                    Google Maps पर देखें
                  </Button>

                </div>

              </div>

            </Card.Body>

          </Card>

        </Container>

      </section>

      {/* ================= FOOTER MESSAGE ================= */}

      <section className="bg-primary text-white py-5">

        <Container>

          <Row className="align-items-center">

            <Col md={8}>

              <h3 className="fw-bold">
                आपका सुझाव हमारे लिए महत्वपूर्ण है।
              </h3>

              <p className="mb-0">
                आइए मिलकर शिक्षा, समानता, सामाजिक न्याय और
                भाईचारे के मूल्यों को आगे बढ़ाएं।
              </p>

            </Col>

            <Col md={4} className="text-md-end mt-3 mt-md-0">

              <span className="fs-1">
                ⚖️ 📚 🤝 🇮🇳
              </span>

            </Col>

          </Row>

        </Container>

      </section>

    </div>
  );
};

export default Contact;
