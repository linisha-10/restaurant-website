[35mclient/src/components/Settings.jsx[m[36m:[m[32m14[m[36m:[m        const [showNew[1;31mPassword[m, setShowNew[1;31mPassword[m] = useState(false);
[35mclient/src/components/Settings.jsx[m[36m:[m[32m15[m[36m:[m      const [showConfirm[1;31mPassword[m, setShowConfirm[1;31mPassword[m] = useState(false);
[35mclient/src/components/Settings.jsx[m[36m:[m[32m22[m[36m:[m      const [new[1;31mPassword[m, setNew[1;31mPassword[m] = useState("");
[35mclient/src/components/Settings.jsx[m[36m:[m[32m23[m[36m:[m      const [confirm[1;31mPassword[m, setConfirm[1;31mPassword[m] = useState("");
[35mclient/src/components/Settings.jsx[m[36m:[m[32m87[m[36m:[m      const handle[1;31mPassword[mReset = async () => {
[35mclient/src/components/Settings.jsx[m[36m:[m[32m88[m[36m:[m        if (!resetEmail || !new[1;31mPassword[m || new[1;31mPassword[m !== confirm[1;31mPassword[m) {
[35mclient/src/components/Settings.jsx[m[36m:[m[32m93[m[36m:[m        const response = await axios.post("http://localhost:5000/api/reset-[1;31mpassword[m", {
[35mclient/src/components/Settings.jsx[m[36m:[m[32m95[m[36m:[m          new[1;31mPassword[m,
[35mclient/src/components/Settings.jsx[m[36m:[m[32m99[m[36m:[m        toast.success(response.data.message || "[1;31mPassword[m reset successfully!");    setModalOpen(false);
[35mclient/src/components/Settings.jsx[m[36m:[m[32m100[m[36m:[m          setNew[1;31mPassword[m("");
[35mclient/src/components/Settings.jsx[m[36m:[m[32m101[m[36m:[m          setConfirm[1;31mPassword[m("");
[35mclient/src/components/Settings.jsx[m[36m:[m[32m103[m[36m:[m          console.error("[1;31mPassword[m reset error:", error);
[35mclient/src/components/Settings.jsx[m[36m:[m[32m104[m[36m:[m      toast.error(error?.response?.data?.message || "Failed to reset [1;31mpassword[m");  }
[35mclient/src/components/Settings.jsx[m[36m:[m[32m166[m[36m:[m        Change [1;31mPassword[m
[35mclient/src/components/Settings.jsx[m[36m:[m[32m241[m[36m:[m            <h3 className="reset-modal-heading">Reset [1;31mPassword[m</h3>
[35mclient/src/components/Settings.jsx[m[36m:[m[32m254[m[36m:[m              <label>New [1;31mPassword[m</label>
[35mclient/src/components/Settings.jsx[m[36m:[m[32m255[m[36m:[m              <div className="reset-modal-[1;31mpassword[m-wrapper">
[35mclient/src/components/Settings.jsx[m[36m:[m[32m257[m[36m:[m                  type={showNew[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m258[m[36m:[m                  placeholder="Enter new [1;31mpassword[m"
[35mclient/src/components/Settings.jsx[m[36m:[m[32m259[m[36m:[m                  value={new[1;31mPassword[m}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m260[m[36m:[m                  onChange={(e) => setNew[1;31mPassword[m(e.target.value)}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m264[m[36m:[m                  onClick={() => setShowNew[1;31mPassword[m(!showNew[1;31mPassword[m)}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m266[m[36m:[m                  {showNew[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m272[m[36m:[m              <label>Confirm [1;31mPassword[m</label>
[35mclient/src/components/Settings.jsx[m[36m:[m[32m273[m[36m:[m              <div className="reset-modal-[1;31mpassword[m-wrapper">
[35mclient/src/components/Settings.jsx[m[36m:[m[32m275[m[36m:[m                  type={showConfirm[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m276[m[36m:[m                  placeholder="Confirm new [1;31mpassword[m"
[35mclient/src/components/Settings.jsx[m[36m:[m[32m277[m[36m:[m                  value={confirm[1;31mPassword[m}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m278[m[36m:[m                  onChange={(e) => setConfirm[1;31mPassword[m(e.target.value)}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m282[m[36m:[m                  onClick={() => setShowConfirm[1;31mPassword[m(!showConfirm[1;31mPassword[m)}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m284[m[36m:[m                  {showConfirm[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mclient/src/components/Settings.jsx[m[36m:[m[32m290[m[36m:[m        <button onClick={handle[1;31mPassword[mReset} className="reset-modal-save-btn">
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m14[m[36m:[mconst [new[1;31mPassword[m, setNew[1;31mPassword[m] = useState("");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m15[m[36m:[m  const [confirm[1;31mPassword[m, setConfirm[1;31mPassword[m] = useState("");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m16[m[36m:[m  const [showNew[1;31mPassword[m, setShowNew[1;31mPassword[m] = useState(false);
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m17[m[36m:[m  const [showConfirm[1;31mPassword[m, setShowConfirm[1;31mPassword[m] = useState(false);
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m20[m[36m:[m    const [[1;31mpassword[m, set[1;31mPassword[m] = useState("");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m22[m[36m:[m    const [show[1;31mPassword[m, setShow[1;31mPassword[m] = useState(false);
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m34[m[36m:[m        body: JSON.stringify({ email, [1;31mpassword[m }),
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m47[m[36m:[m    const handle[1;31mPassword[mReset = async () => {
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m48[m[36m:[m    if (!resetEmail || !new[1;31mPassword[m || new[1;31mPassword[m !== confirm[1;31mPassword[m) {
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m54[m[36m:[m      const response = await axios.post("http://localhost:5000/api/reset-[1;31mpassword[m", {
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m56[m[36m:[m        new[1;31mPassword[m,
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m59[m[36m:[m      toast.success(response.data.message || "[1;31mPassword[m reset successfully!");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m62[m[36m:[m      setNew[1;31mPassword[m("");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m63[m[36m:[m      setConfirm[1;31mPassword[m("");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m65[m[36m:[m      console.error("[1;31mPassword[m reset error:", error);
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m66[m[36m:[m      toast.error(error?.response?.data?.message || "Failed to reset [1;31mpassword[m");
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m103[m[36m:[m            <label htmlFor="[1;31mpassword[m">[1;31mPassword[m</label>
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m106[m[36m:[m              id="[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m107[m[36m:[m              type={show[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m108[m[36m:[m              placeholder="Enter [1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m109[m[36m:[m              value={[1;31mpassword[m}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m110[m[36m:[m              onChange={(e) => set[1;31mPassword[m(e.target.value)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m114[m[36m:[m              className="toggle-[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m115[m[36m:[m              onClick={() => setShow[1;31mPassword[m(!show[1;31mPassword[m)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m117[m[36m:[m              {show[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m126[m[36m:[m              Forgot [1;31mPassword[m?
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m141[m[36m:[m    <div className="reset-[1;31mpassword[m-modal">
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m142[m[36m:[m      <div className="reset-[1;31mpassword[m-box">
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m147[m[36m:[m        <form onSubmit={handle[1;31mPassword[mReset} className="admin-login-form">
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m148[m[36m:[m          <h2 style={{ fontSize: "32px"}}>Reset [1;31mPassword[m</h2>
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m165[m[36m:[m            <label htmlFor="new-[1;31mpassword[m">New [1;31mPassword[m</label>
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m168[m[36m:[m              id="new-[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m169[m[36m:[m              type={showNew[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m170[m[36m:[m              placeholder="Enter new [1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m171[m[36m:[m              value={new[1;31mPassword[m}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m172[m[36m:[m              onChange={(e) => setNew[1;31mPassword[m(e.target.value)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m176[m[36m:[m              className="toggle-[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m177[m[36m:[m              onClick={() => setShowNew[1;31mPassword[m(!showNew[1;31mPassword[m)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m179[m[36m:[m              {showNew[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m185[m[36m:[m            <label htmlFor="confirm-[1;31mpassword[m">Confirm [1;31mPassword[m</label>
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m188[m[36m:[m              id="confirm-[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m189[m[36m:[m              type={showConfirm[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m190[m[36m:[m              placeholder="Confirm [1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m191[m[36m:[m              value={confirm[1;31mPassword[m}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m192[m[36m:[m              onChange={(e) => setConfirm[1;31mPassword[m(e.target.value)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m196[m[36m:[m              className="toggle-[1;31mpassword[m"
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m197[m[36m:[m              onClick={() => setShowConfirm[1;31mPassword[m(!showConfirm[1;31mPassword[m)}
[35mclient/src/components/admin/AdminLogin.jsx[m[36m:[m[32m199[m[36m:[m              {showConfirm[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m12[m[36m:[m  const [show[1;31mPassword[m, setShow[1;31mPassword[m] = useState(false);
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m15[m[36m:[m  const [[1;31mpassword[m, set[1;31mPassword[m] = useState("");
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m29[m[36m:[m      body: JSON.stringify({ name, email, [1;31mpassword[m }),
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m86[m[36m:[m            <label htmlFor="[1;31mpassword[m">[1;31mPassword[m</label>
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m89[m[36m:[m              id="[1;31mpassword[m"
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m90[m[36m:[m              type={show[1;31mPassword[m ? "text" : "[1;31mpassword[m"}
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m91[m[36m:[m              placeholder="Enter [1;31mpassword[m"
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m92[m[36m:[m              value={[1;31mpassword[m}
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m93[m[36m:[m              onChange={(e) => set[1;31mPassword[m(e.target.value)}
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m97[m[36m:[m              className="toggle-[1;31mpassword[m"
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m98[m[36m:[m              onClick={() => setShow[1;31mPassword[m(!show[1;31mPassword[m)}
[35mclient/src/components/admin/AdminSignup.jsx[m[36m:[m[32m100[m[36m:[m              {show[1;31mPassword[m ? <FaEyeSlash /> : <FaEye />}
[35mserver/middleware/verifyToken.js[m[36m:[m[32m13[m[36m:[m    const decoded = jwt.verify(token, process.env.JWT_[1;31mSECRET[m);
[35mserver/models/Admin.js[m[36m:[m[32m15[m[36m:[m  [1;31mpassword[m: {
[35mserver/routes/adminRoutes.js[m[36m:[m[32m11[m[36m:[m    process.env.JWT_[1;31mSECRET[m,
[35mserver/routes/adminRoutes.js[m[36m:[m[32m17[m[36m:[m  const { name, email, [1;31mpassword[m } = req.body;
[35mserver/routes/adminRoutes.js[m[36m:[m[32m25[m[36m:[m    const hashed[1;31mPassword[m = await bcrypt.hash([1;31mpassword[m, 10);
[35mserver/routes/adminRoutes.js[m[36m:[m[32m30[m[36m:[m      [1;31mpassword[m: hashed[1;31mPassword[m,
[35mserver/routes/adminRoutes.js[m[36m:[m[32m44[m[36m:[m  const { email, [1;31mpassword[m } = req.body;
[35mserver/routes/adminRoutes.js[m[36m:[m[32m53[m[36m:[m    const isMatch = await bcrypt.compare([1;31mpassword[m, admin.[1;31mpassword[m);
[35mserver/routes/adminRoutes.js[m[36m:[m[32m55[m[36m:[m      return res.status(401).json({ message: "Invalid [1;31mpassword[m" });
[35mserver/routes/adminRoutes.js[m[36m:[m[32m74[m[36m:[mrouter.post("/reset-[1;31mpassword[m", async (req, res) => {
[35mserver/routes/adminRoutes.js[m[36m:[m[32m75[m[36m:[m  const { email, new[1;31mPassword[m } = req.body;
[35mserver/routes/adminRoutes.js[m[36m:[m[32m77[m[36m:[m  if (!email || !new[1;31mPassword[m) {
[35mserver/routes/adminRoutes.js[m[36m:[m[32m78[m[36m:[m    return res.status(400).json({ message: "Email and new [1;31mpassword[m are required." });
[35mserver/routes/adminRoutes.js[m[36m:[m[32m88[m[36m:[m    const hashed[1;31mPassword[m = await bcrypt.hash(new[1;31mPassword[m, 10);
[35mserver/routes/adminRoutes.js[m[36m:[m[32m89[m[36m:[m    admin.[1;31mpassword[m = hashed[1;31mPassword[m;
[35mserver/routes/adminRoutes.js[m[36m:[m[32m92[m[36m:[m    res.status(200).json({ message: "[1;31mPassword[m reset successfully!" });
[35mserver/routes/adminRoutes.js[m[36m:[m[32m94[m[36m:[m    console.error("Reset [1;31mpassword[m error:", error);
[35mserver/sendEmail.js[m[36m:[m[32m9[m[36m:[m      [1;31mpass:[m process.env.EMAIL_PASS,
