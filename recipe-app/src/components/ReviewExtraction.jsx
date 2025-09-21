import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ExtractionPreview({ claimId }) {
  const [claim, setClaim] = useState(null);

  useEffect(() => {
    if (claimId) {
      axios.get(`/api/claims/${claimId}`).then(res => setClaim(res.data));
    }
  }, [claimId]);

  if (!claim) return <div>Loading...</div>;

  return (
    <div>
      <h3>Extracted Text</h3>
      <pre>{claim.extractedText}</pre>
      <h3>Entities</h3>
      <ul>
        {claim.entities.map((e, i) => (
          <li key={i}>{e.type}: {e.text}</li>
        ))}
      </ul>
    </div>
  );
}
