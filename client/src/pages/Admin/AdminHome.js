import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-felx flex-column mt-4">
          <h1>
            Welcome Admin <i className="text-success">{user?.name}</i>
          </h1>
          <h3>Manage Blood Bank App </h3>
          <hr />
          <p>
            "Welcome to our Blood Bank, a dedicated center of care where science, compassion, and service come together to support the most precious gift of all — life. In critical moments, when every second matters, our Blood Bank plays a vital role in providing safe, screened, and reliable blood to patients in need. From emergency surgeries and trauma cases to life-saving treatments for cancer, anemia, and countless medical conditions, our mission is to ensure that no life is lost due to the shortage of blood.

Here, we believe that blood donation is not just an act of kindness; it is a powerful contribution to society. A single donation can save up to three lives, and each donor becomes a silent hero, touching lives they may never meet. Our facility follows strict quality standards, advanced testing procedures, and secure storage protocols to ensure every unit is safe, healthy, and ready to be delivered when required.

We also focus on creating awareness, promoting voluntary donation, and building a community of regular donors who understand the importance of giving. Through health camps, awareness programs, modern tracking systems, and trained medical professionals, we strive to make the blood donation and receiving process smooth, transparent, and accessible.

At our Blood Bank, we honor humanity by serving with integrity, dedication, and empathy. We invite you to join us in this mission — to inspire more donors, support patients, and spread the message that every donor is a lifesaver. Together, we can create a future where no patient suffers due to lack of blood and every call for help is answered with hope and courage.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
