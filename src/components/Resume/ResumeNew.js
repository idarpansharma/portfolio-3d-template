import React from "react";
import { Container, Row, Button } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import { profile } from "../../profile";

function ResumeNew() {
  const [available, setAvailable] = React.useState(false);
  const pdf = process.env.PUBLIC_URL + profile.resumePath;
  React.useEffect(() => {
    fetch(pdf, { method: "HEAD" }).then(res => setAvailable(res.ok && (res.headers.get("content-type") || "").includes("pdf"))).catch(() => setAvailable(false));
  }, [pdf]);
  return <Container fluid className="resume-section">
    <Row style={{ justifyContent: "center" }}>
      {available ? <Button variant="primary" href={pdf} target="_blank" rel="noreferrer" style={{ maxWidth: "250px" }}><AiOutlineDownload /> Download CV</Button> : <p>Add your public resume as public/resume.pdf.</p>}
    </Row>
    {available && <iframe title="Resume preview" src={pdf} width="100%" height="900" style={{ border: 0 }} />}
  </Container>;
}
export default ResumeNew;
