import { useEffect, useMemo, useState } from "react";
import { supabase } from "./supabaseClient";
import "./App.css";

/* =========================
   DEMO BOOKS
========================= */

const initialBooks = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    condition: "Like New",
    price: 180,
    type: "Sale",
    seller: "Demo · Ananya",
    image: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
    isDemo: true
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    condition: "Good",
    price: 250,
    type: "Sale",
    seller: "Demo · Rahul",
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    isDemo: true
  },
  {
    id: 3,
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    category: "Biography",
    condition: "Like New",
    price: 150,
    type: "Exchange",
    seller: "Demo · Meera",
    image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg",
    isDemo: true
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Hector Garcia",
    category: "Self Help",
    condition: "Good",
    price: 200,
    type: "Sale",
    seller: "Demo · Kiran",
    image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
    isDemo: true
  },
  {
    id: 5,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Business",
    condition: "Like New",
    price: 220,
    type: "Sale",
    seller: "Demo · Priya",
    image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    isDemo: true
  },
  {
    id: 6,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Business",
    condition: "Good",
    price: 170,
    type: "Sale",
    seller: "Demo · Arjun",
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    isDemo: true
  },
  {
    id: 7,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    category: "Fiction",
    condition: "Like New",
    price: 300,
    type: "Sale",
    seller: "Demo · Sneha",
    image: "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg",
    isDemo: true
  },
  {
    id: 8,
    title: "The Fault in Our Stars",
    author: "John Green",
    category: "Fiction",
    condition: "Good",
    price: 140,
    type: "Exchange",
    seller: "Demo · Aditya",
    image: "https://covers.openlibrary.org/b/isbn/9780525478812-L.jpg",
    isDemo: true
  },
  {
    id: 9,
    title: "Think Like a Monk",
    author: "Jay Shetty",
    category: "Self Help",
    condition: "Like New",
    price: 210,
    type: "Sale",
    seller: "Demo · Nisha",
    image: "https://covers.openlibrary.org/b/isbn/9781982134488-L.jpg",
    isDemo: true
  },
  {
    id: 10,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Self Help",
    condition: "Good",
    price: 190,
    type: "Sale",
    seller: "Demo · Varun",
    image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    isDemo: true
  },
  {
    id: 11,
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Business",
    condition: "Like New",
    price: 240,
    type: "Exchange",
    seller: "Demo · Kavya",
    image: "https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg",
    isDemo: true
  },
  {
    id: 12,
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    category: "Business",
    condition: "Good",
    price: 280,
    type: "Sale",
    seller: "Demo · Akash",
    image: "https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg",
    isDemo: true
  },
  {
    id: 13,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Computer Science",
    condition: "Good",
    price: 450,
    type: "Sale",
    seller: "Demo · Rohan",
    image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg",
    isDemo: true
  },
  {
    id: 14,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Computer Science",
    condition: "Like New",
    price: 350,
    type: "Exchange",
    seller: "Demo · Divya",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    isDemo: true
  },
  {
    id: 15,
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    category: "Computer Science",
    condition: "Good",
    price: 320,
    type: "Sale",
    seller: "Demo · Manav",
    image: "https://covers.openlibrary.org/b/isbn/9781260440232-L.jpg",
    isDemo: true
  },
  {
    id: 16,
    title: "Let Us C",
    author: "Yashavant Kanetkar",
    category: "Computer Science",
    condition: "Used",
    price: 120,
    type: "Sale",
    seller: "Demo · Isha",
    image: "https://covers.openlibrary.org/b/isbn/9789355512010-L.jpg",
    isDemo: true
  },
  {
    id: 17,
    title: "Engineering Mathematics",
    author: "B. S. Grewal",
    category: "Academic",
    condition: "Good",
    price: 280,
    type: "Sale",
    seller: "Demo · Neha",
    image: "https://covers.openlibrary.org/b/isbn/9788174091955-L.jpg",
    isDemo: true
  },
  {
    id: 18,
    title: "Concepts of Physics",
    author: "H. C. Verma",
    category: "Academic",
    condition: "Used",
    price: 220,
    type: "Exchange",
    seller: "Demo · Karthik",
    image: "https://covers.openlibrary.org/b/isbn/9788177091878-L.jpg",
    isDemo: true
  },
  {
    id: 19,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    category: "Computer Science",
    condition: "Like New",
    price: 400,
    type: "Sale",
    seller: "Demo · Pooja",
    image: "https://covers.openlibrary.org/b/isbn/9781119800361-L.jpg",
    isDemo: true
  },
  {
    id: 20,
    title: "The 5 AM Club",
    author: "Robin Sharma",
    category: "Self Help",
    condition: "Good",
    price: 160,
    type: "Sale",
    seller: "Demo · Akhil",
    image: "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg",
    isDemo: true
  },
  {
    id: 21,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Biography",
    condition: "Like New",
    price: 260,
    type: "Exchange",
    seller: "Demo · Riya",
    image: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    isDemo: true
  },
  {
    id: 22,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    category: "Self Help",
    condition: "Good",
    price: 190,
    type: "Sale",
    seller: "Demo · Varsha",
    image: "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg",
    isDemo: true
  },
  {
    id: 23,
    title: "Richest Man in Babylon",
    author: "George S. Clason",
    category: "Business",
    condition: "Used",
    price: 130,
    type: "Sale",
    seller: "Demo · Dev",
    image: "https://covers.openlibrary.org/b/isbn/9780451205360-L.jpg",
    isDemo: true
  },
  {
    id: 24,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    category: "Academic",
    condition: "Good",
    price: 350,
    type: "Exchange",
    seller: "Demo · Ananya",
    image: "https://covers.openlibrary.org/b/isbn/9780073523323-L.jpg",
    isDemo: true
  }
];

/* =========================
   CATEGORIES AND NAVIGATION
========================= */

const categories = [
  "All",
  "Fiction",
  "Self Help",
  "Biography",
  "Business",
  "Computer Science",
  "Academic"
];

const navItems = [
  "Home",
  "Explore Books",
  "Sell a Book",
  "Dashboard",
  "Messages"
];

/* =========================
   MAIN APP
========================= */

function App() {
  const [connectionStatus, setConnectionStatus] = useState("Checking...");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("Home");

  const [books, setBooks] = useState(initialBooks);
  const [selectedBook, setSelectedBook] = useState(initialBooks[0]);
  const [showExchangeForm, setShowExchangeForm] = useState(false);
const [exchangeBookId, setExchangeBookId] = useState("");
const [exchangeMessage, setExchangeMessage] = useState("");
const [exchangeLoading, setExchangeLoading] = useState(false);
const [incomingOffers, setIncomingOffers] = useState([]);
const [offersLoading, setOffersLoading] = useState(false);
  <button
  className="btn secondary"
  onClick={() => {
    if (!user) {
      setNotice("Please log in to make an exchange offer.");
      go("Login");
      return;
    }

    setNotice("Exchange offer feature is coming next!");
  }}
>
  Exchange
</button>

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("Newest");

  const [wishlist, setWishlist] = useState([]);
  const [conversations, setConversations] = useState([]);
const [activeConversation, setActiveConversation] = useState(null);
const [conversationMessages, setConversationMessages] = useState([]);
const [messageText, setMessageText] = useState("");
const [messageLoading, setMessageLoading] = useState(false);

  const [notice, setNotice] = useState("");
  const[imageFile,setlmageFile] = useState(null);
 

  const [sellForm, setSellForm] = useState({
    title: "",
    author: "",
    category: "Academic",
    condition: "Good",
    price: "",
    type: "Sale",
    description: ""
  });

  const [notifications, setNotifications] = useState([]);

  /* Remaining app functions and pages continue in Part 2 */
  /* =========================
     NAVIGATION
  ========================= */

  const go = (next) => {
    setPage(next);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* =========================
     FORMAT DATABASE BOOKS
  ========================= */

  const formatBook = (book) => ({
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    condition: book.condition,
    price: Number(book.price || 0),
    type: book.listing_type || "Sale",
    seller: "BookLoop seller",
    sellerId: book.seller_id,
    image: book.image_url || "",
    description: book.description || "",
    location: book.location || "",
    lookingFor: book.looking_for || "",
    isDemo: false
  });

  /* =========================
     LOAD SUPABASE BOOKS
  ========================= */

  const loadBooks = async () => {
    try {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Books loading error:", error);
        setConnectionStatus("Connection failed");
        return;
      }

      const realBooks = (data || []).map(formatBook);

      setBooks([...realBooks, ...initialBooks]);
      setConnectionStatus("Connected successfully!");
    } catch (error) {
      console.error("Supabase connection error:", error);
      setConnectionStatus("Connection failed");
    }
  };

  /* =========================
     CHECK AUTHENTICATION
  ========================= */

  useEffect(() => {
    loadBooks();

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Session error:", error);
        return;
      }

      setUser(data.session?.user || null);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  /* =========================
     LOAD WISHLIST
  ========================= */

  const loadWishlist = async () => {
    if (!user) {
      setWishlist([]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("favorites")
        .select("book_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Wishlist error:", error);
        return;
      }

      setWishlist((data || []).map((item) => item.book_id));
    } catch (error) {
      console.error("Wishlist loading error:", error);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, [user]);

  /* =========================
     LOAD NOTIFICATIONS
  ========================= */

  const loadNotifications = async () => {
    if (!user) {
      setNotifications([]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Notifications error:", error);
        return;
      }

      setNotifications(data || []);
    } catch (error) {
      console.error("Notification loading error:", error);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [user]);

  /* =========================
     SEARCH AND FILTER BOOKS
  ========================= */

  const filteredBooks = useMemo(() => {
    let result = books.filter((book) =>
      (category === "All" || book.category === category) &&
      (condition === "All" || book.condition === condition) &&
      (!maxPrice || book.price <= Number(maxPrice)) &&
      `${book.title} ${book.author}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (sort === "Price: Low to High") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "Price: High to Low") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    return result;
  }, [books, category, condition, maxPrice, search, sort]);

  /* =========================
     OPEN BOOK DETAILS
  ========================= */

  const openBook = (book) => {
    setSelectedBook(book);
    go("Book Details");
  };

  /* =========================
     ADD OR REMOVE WISHLIST
  ========================= */

  const toggleWish = async (bookId) => {
    if (!user) {
      setNotice("Please log in to save books.");
      go("Login");
      return;
    }

    if (String(bookId).startsWith("sample-") ||
        typeof bookId !== "number" && !String(bookId).match(/^[0-9a-f-]{36}$/i)) {
      setNotice("Demo books cannot be saved to your account.");
      return;
    }

    const alreadySaved = wishlist.includes(bookId);

    if (alreadySaved) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("book_id", bookId);

      if (error) {
        setNotice("Could not remove this book from your wishlist.");
        console.error(error);
        return;
      }

      setWishlist((old) =>
        old.filter((id) => id !== bookId)
      );

      setNotice("Removed from wishlist.");
    } else {
      const { error } = await supabase
        .from("favorites")
        .insert({
          user_id: user.id,
          book_id: bookId
        });

      if (error) {
        setNotice(error.message);
        console.error(error);
        return;
      }

      setWishlist((old) => [...old, bookId]);
      setNotice("Book added to your wishlist!");
    }
  };

  /* =========================
     PUBLISH BOOK
  ========================= */

  const publishBook = async (e) => {
  e.preventDefault();

  if (!user) {
    setNotice("Please log in before publishing.");
    go("Login");
    return;
  }

  try {
    let imageUrl = null;

    if (imageFile) {
      const filePath = `${user.id}/${Date.now()}-${imageFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("book-images")
        .upload(filePath, imageFile);

      if (uploadError) throw uploadError;

      const { data: imageData } = supabase.storage
        .from("book-images")
        .getPublicUrl(filePath);

      imageUrl = imageData.publicUrl;
    }

    const { error } = await supabase.from("books").insert({
      title: sellForm.title,
      author: sellForm.author,
      category: sellForm.category,
      condition: sellForm.condition,
      price: Number(sellForm.price),
      listing_type: sellForm.type,
      description: sellForm.description,
      image_url: imageUrl,
      seller_id: user.id,
      status: "available"
    });

    if (error) throw error;

    setNotice("Your book was published successfully!");
    setImageFile(null);

    setSellForm({
      title: "",
      author: "",
      category: "Academic",
      condition: "Good",
      price: "",
      type: "Sale",
      description: ""
    });

    await loadBooks();
    go("Explore Books");
  } catch (error) {
    console.error("Publishing error:", error);
    setNotice(error.message || "Could not publish your book.");
  }
};

  /* =========================
     LOG OUT
  ========================= */

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setNotice(error.message);
      return;
    }

    setUser(null);
    setWishlist([]);
    setNotifications([]);
    setNotice("You have logged out successfully.");
    go("Home");
  };
  /* =========================
     LOAD CONVERSATIONS
  ========================= */

  const loadConversations = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .or(`user_one.eq.${user.id},user_two.eq.${user.id}`)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Conversations error:", error);
      setNotice(error.message);
      return;
    }

    setConversations(data || []);
  };

  /* =========================
     LOAD CHAT MESSAGES
  ========================= */

  const loadConversationMessages = async (conversation) => {
    setActiveConversation(conversation);
    setMessageLoading(true);

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversation.id)
      .order("created_at", { ascending: true });

    setMessageLoading(false);

    if (error) {
      console.error("Messages error:", error);
      setNotice(error.message);
      return;
    }

    setConversationMessages(data || []);
  };

  /* =========================
     START A CONVERSATION
  ========================= */

  const startConversation = async (book) => {
    if (!user) {
      setNotice("Please log in to message the seller.");
      go("Login");
      return;
    }

    if (!book.seller_id) {
      setNotice("This demo book has no real seller account.");
      return;
    }

    if (book.seller_id === user.id) {
      setNotice("You cannot message yourself.");
      return;
    }

    const { data: existing, error: searchError } = await supabase
      .from("conversations")
      .select("*")
      .or(`user_one.eq.${user.id},user_two.eq.${user.id}`);

    if (searchError) {
      setNotice(searchError.message);
      return;
    }

    const found = (existing || []).find(
      (conversation) =>
        (conversation.user_one === user.id &&
          conversation.user_two === book.seller_id) ||
        (conversation.user_one === book.seller_id &&
          conversation.user_two === user.id)
    );

    let conversation = found;

    if (!conversation) {
      const { data, error } = await supabase
        .from("conversations")
        .insert({
          user_one: user.id,
          user_two: book.seller_id,
          book_id: book.id
        })
        .select()
        .single();

      if (error) {
        setNotice(error.message);
        return;
      }

      conversation = data;
    }

    await loadConversations();
    await loadConversationMessages(conversation);
    go("Messages");
  };

  /* =========================
     SEND A MESSAGE
  ========================= */

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!user || !activeConversation || !messageText.trim()) {
      return;
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: activeConversation.id,
        sender_id: user.id,
        content: messageText.trim()
      })
      .select()
      .single();

    if (error) {
      setNotice(error.message);
      return;
    }

    setConversationMessages((previous) => [
      ...previous,
      data
    ]);

    setMessageText("");
  };
  const submitExchangeOffer = async (e) => {
  e.preventDefault();

  if (!user) {
    setNotice("Please log in first.");
    go("Login");
    return;
  }

  if (!selectedBook.seller_id) {
    setNotice("This demo book has no real seller.");
    return;
  }

  if (selectedBook.seller_id === user.id) {
    setNotice("You cannot exchange your own book.");
    return;
  }

  if (!exchangeBookId) {
    setNotice("Please select a book to offer.");
    return;
  }

  setExchangeLoading(true);

  const { error } = await supabase
    .from("exchange_offers")
    .insert({
      book_id: selectedBook.id,
      offer_book_id: exchangeBookId,
      sender_id: user.id,
      message: exchangeMessage,
      status: "pending"
    });

  setExchangeLoading(false);

  if (error) {
    setNotice(error.message);
    return;
  }

  setNotice("Your exchange offer was sent!");
  setShowExchangeForm(false);
  setExchangeBookId("");
  setExchangeMessage("");
};

  /* =========================
     LOGIN COMPONENT
  ========================= */
  const loadIncomingOffers = async () => {
  if (!user) return;

  setOffersLoading(true);

  try {
    const { data: myBooks, error: booksError } = await supabase
      .from("books")
      .select("id")
      .eq("seller_id", user.id);

    if (booksError) throw booksError;

    const bookIds = (myBooks || []).map((book) => book.id);

    if (bookIds.length === 0) {
      setIncomingOffers([]);
      return;
    }

    const { data, error } = await supabase
      .from("exchange_offers")
      .select("*")
      .in("book_id", bookIds)
      .order("created_at", { ascending: false });

    if (error) throw error;

    setIncomingOffers(data || []);
  } catch (error) {
    setNotice(error.message);
  } finally {
    setOffersLoading(false);
  }
};
const updateOfferStatus = async (offerId, status) => {
  const { error } = await supabase
    .from("exchange_offers")
    .update({ status })
    .eq("id", offerId);

  if (error) {
    setNotice(error.message);
    return;
  }

  setNotice(`Exchange offer ${status}!`);
  await loadIncomingOffers();
};

  const Login = () => {
    const handleLogin = async (e) => {
      e.preventDefault();

      const email = e.currentTarget.elements.email.value.trim();
      const password = e.currentTarget.elements.password.value;

      try {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password
          });

        if (error) {
          setNotice(error.message);
          return;
        }

        setUser(data.user);
        setNotice("Welcome back to BookLoop!");
        go("Dashboard");
      } catch (error) {
        console.error("Login error:", error);
        setNotice("Something went wrong. Please try again.");
      }
    };

    return (
      <section className="section page-section narrow">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Log in to BookLoop</h1>

        <form className="form-card" onSubmit={handleLogin}>
          <label>
            Email
            <input
              name="email"
              required
              type="email"
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              name="password"
              required
              type="password"
              placeholder="Your password"
            />
          </label>

          <button className="btn primary full" type="submit">
            Log in
          </button>

          <p className="muted">
            New to BookLoop?{" "}
            <button
              type="button"
              className="text-link"
              onClick={() => go("Sign Up")}
            >
              Create an account
            </button>
          </p>
        </form>
      </section>
    );
  };

  /* =========================
     SIGNUP COMPONENT
  ========================= */

  const Signup = () => {
    const handleSignup = async (e) => {
      e.preventDefault();

      const name = e.currentTarget.elements.fullName.value.trim();
      const email = e.currentTarget.elements.email.value.trim();
      const password = e.currentTarget.elements.password.value;

      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name
            }
          }
        });

        if (error) {
          setNotice(error.message);
          return;
        }

        if (data.session) {
          setUser(data.user);
          setNotice("Account created successfully! Welcome to BookLoop.");
          go("Dashboard");
        } else {
          setNotice(
            "Account created! Please check your email to confirm your account."
          );
        }
      } catch (error) {
        console.error("Signup error:", error);
        setNotice("Something went wrong. Please try again.");
      }
    };

    return (
      <section className="section page-section narrow">
        <span className="eyebrow">JOIN THE COMMUNITY</span>
        <h1>Create your account</h1>

        <form className="form-card" onSubmit={handleSignup}>
          <label>
            Your name
            <input
              name="fullName"
              required
              placeholder="Full name"
            />
          </label>

          <label>
            Email
            <input
              name="email"
              required
              type="email"
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              name="password"
              required
              type="password"
              minLength="6"
              placeholder="At least 6 characters"
            />
          </label>

          <button className="btn primary full" type="submit">
            Create account
          </button>
        </form>
      </section>
    );
  };
  /* =========================
     BOOK CARD
  ========================= */

  const bookCard = (book) => (
    <article className="book-card" key={book.id}>
      <button
        className="book-cover"
        onClick={() => openBook(book)}
        aria-label={`View ${book.title}`}
      >
        <img
          src={book.image || "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg"}
          alt={book.title}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg";
          }}
        />
      </button>

      <div className="book-card-body">
        <div className="book-card-top">
          <span className="eyebrow">{book.category}</span>

          <button
            className={`heart ${wishlist.includes(book.id) ? "active" : ""}`}
            onClick={() => toggleWish(book.id)}
            aria-label="Add to wishlist"
          >
            {wishlist.includes(book.id) ? "♥" : "♡"}
          </button>
        </div>

        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>

        <div className="book-card-bottom">
          <strong>₹{book.price}</strong>
          <span>{book.condition}</span>
        </div>

        <button
          className="text-link"
          onClick={() => openBook(book)}
        >
          View details →
        </button>
      </div>
    </article>
  );

  /* =========================
     HOMEPAGE
  ========================= */

  const Home = () => (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A NEW CHAPTER STARTS HERE</span>

          <h1>Discover books. Share stories. Save more.</h1>

          <p>
            Buy, sell and exchange pre-loved books with a community
            of readers. Give every good book a second life.
          </p>

          <div className="hero-actions">
            <button
              className="btn primary"
              onClick={() => go("Explore Books")}
            >
              Explore Books
            </button>

            <button
              className="btn secondary"
              onClick={() => go("Sell a Book")}
            >
              Sell Your Book
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1000"
            alt="A reader holding a book"
          />
        </div>
      </section>

      <section className="search-strip">
        <div>
          <span className="eyebrow">FIND YOUR NEXT READ</span>
          <h2>What are you looking for?</h2>
        </div>

        <input
          type="search"
          placeholder="Search by book title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn primary"
          onClick={() => go("Explore Books")}
        >
          Search books
        </button>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE BY INTEREST</span>
            <h2>Find books you'll love</h2>
          </div>

          <button
            className="text-link"
            onClick={() => go("Explore Books")}
          >
            View all books →
          </button>
        </div>

        <div className="category-list">
          {categories.slice(1).map((item) => (
            <button
              className="category-chip"
              key={item}
              onClick={() => {
                setCategory(item);
                go("Explore Books");
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR READERS</span>
            <h2>Recently listed books</h2>
          </div>

          <button
            className="text-link"
            onClick={() => go("Explore Books")}
          >
            Explore all →
          </button>
        </div>

        <div className="book-grid">
          {books.slice(0, 4).map(bookCard)}
        </div>
      </section>

      <section className="section how-section">
        <span className="eyebrow">SIMPLE. THOUGHTFUL. CIRCULAR.</span>
        <h2>How BookLoop works</h2>

        <div className="steps">
          <div className="step-card">
            <span>01</span>
            <h3>Discover</h3>
            <p>Find books listed by fellow readers.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Connect</h3>
            <p>Message sellers and discuss a book or exchange.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Pass it on</h3>
            <p>Arrange a safe meetup or discuss courier delivery.</p>
          </div>
        </div>
      </section>

      <section className="community-banner">
        <div>
          <span className="eyebrow">JOIN THE READING COMMUNITY</span>
          <h2>One book can begin a whole new story.</h2>
          <p>List a book or find your next favourite read.</p>
        </div>

        <button
          className="btn primary"
          onClick={() => go("Sign Up")}
        >
          Join BookLoop
        </button>
      </section>
    </>
  );

  /* =========================
     EXPLORE BOOKS
  ========================= */

  const Explore = () => (
    <section className="section page-section">
      <span className="eyebrow">THE BOOK MARKETPLACE</span>

      <h1>Explore books</h1>

      <p className="muted">
        Find your next read from books shared by other readers.
      </p>

      <div className="filters">
        <input
          type="search"
          placeholder="Search title or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option>All</option>
          <option>Like New</option>
          <option>Good</option>
          <option>Acceptable</option>
          <option>Used</option>
        </select>

        <input
          type="number"
          min="0"
          placeholder="Maximum price (₹)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option>Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      <div className="section-heading">
        <h2>{filteredBooks.length} books found</h2>

        <button
          className="text-link"
          onClick={() => {
            setSearch("");
            setCategory("All");
            setCondition("All");
            setMaxPrice("");
            setSort("Newest");
          }}
        >
          Clear filters
        </button>
      </div>

      <div className="book-grid">
        {filteredBooks.map(bookCard)}
      </div>

      {filteredBooks.length === 0 && (
        <div className="empty-panel">
          <h3>No books found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </section>
  );

  /* =========================
     SELL A BOOK
  ========================= */

  const Sell = () => (
    <section className="section page-section narrow">
      <span className="eyebrow">PASS IT FORWARD</span>

      <h1>Sell or exchange a book</h1>

      {!user && (
        <div className="empty-panel">
          <p>Please log in before publishing a book.</p>

          <button
            className="btn primary"
            onClick={() => go("Login")}
          >
            Log in
          </button>
        </div>
      )}

      <form className="form-card" onSubmit={publishBook}>
        <label>
          Book title
          <input
            required
            value={sellForm.title}
            onChange={(e) =>
              setSellForm({
                ...sellForm,
                title: e.target.value
              })
            }
            placeholder="Enter book title"
          />
        </label>

        <label>
          Author
          <input
            required
            value={sellForm.author}
            onChange={(e) =>
              setSellForm({
                ...sellForm,
                author: e.target.value
              })
            }
            placeholder="Enter author name"
          />
        </label>

        <div className="form-row">
          <label>
            Category
            <select
              value={sellForm.category}
              onChange={(e) =>
                setSellForm({
                  ...sellForm,
                  category: e.target.value
                })
              }
            >
              {categories.slice(1).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label>
            Condition
            <select
              value={sellForm.condition}
              onChange={(e) =>
                setSellForm({
                  ...sellForm,
                  condition: e.target.value
                })
              }
            >
              <option>Like New</option>
              <option>Good</option>
              <option>Acceptable</option>
              <option>Used</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Price (₹)
            <input
              required
              type="number"
              min="0"
              value={sellForm.price}
              onChange={(e) =>
                setSellForm({
                  ...sellForm,
                  price: e.target.value
                })
              }
            />
          </label>

          <label>
            Listing type
            <select
              value={sellForm.type}
              onChange={(e) =>
                setSellForm({
                  ...sellForm,
                  type: e.target.value
                })
              }
            >
              <option>Sale</option>
              <option>Exchange</option>
            </select>
          </label>
        </div>
        

        <label>
          Description
          <textarea
            rows="4"
            value={sellForm.description}
            onChange={(e) =>
              setSellForm({
                ...sellForm,
                description: e.target.value
              })
            }
            placeholder="Share the book's condition or anything readers should know."
          />
        </label>
        <label>
  Book Image
  <input
    type="file"
    accept="image/*"
    onChange={(e) => setImageFile(e.target.files[0])}
  />
</label>

{imageFile && (
  <img
    src={URL.createObjectURL(imageFile)}
    alt="Book preview"
    className="book-image-preview"
    style={{ width: "150px", borderRadius: "8px" }}
  />
)}

        <button
          className="btn primary full"
          type="submit"
          disabled={!user}
        >
          Publish listing


        </button>
      </form>
    </section>
  );

  /* =========================
     BOOK DETAILS
  ========================= */

  const Details = () =>
    selectedBook && (
      <section className="section page-section detail-layout">
        <img
          className="detail-cover"
          src={selectedBook.image}
          alt={selectedBook.title}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg";
          }}
        />

        <div>
          <span className="eyebrow">
            {selectedBook.category} · {selectedBook.type}
          </span>

          <h1>{selectedBook.title}</h1>

          <p className="muted">
            by {selectedBook.author}
          </p>

          <h2>₹{selectedBook.price}</h2>

          <p>
            Condition: <strong>{selectedBook.condition}</strong>
          </p>

          <p>Listed by {selectedBook.seller}</p>

          <p className="detail-description">
            {selectedBook.description ||
              "A pre-loved book looking for its next reader. Message the seller to discuss the book and arrange a safe handover."}
          </p>

          {selectedBook.location && (
            <p>Location: {selectedBook.location}</p>
          )}

          <div className="hero-actions">
            {showExchangeForm && (
  <form className="exchange-form" onSubmit={submitExchangeOffer}>
    <h3>Offer a book in exchange</h3>

    <label>Select your book</label>
    <select
      value={exchangeBookId}
      onChange={(e) => setExchangeBookId(e.target.value)}
      required
    >
      <option value="">Choose your book</option>
      {books
        .filter((book) => book.seller_id === user?.id)
        .map((book) => (
          <option key={book.id} value={book.id}>
            {book.title}
          </option>
        ))}
    </select>

    <label>Message (optional)</label>
    <textarea
      value={exchangeMessage}
      onChange={(e) => setExchangeMessage(e.target.value)}
      placeholder="I'd like to exchange my book..."
    />

    <button type="submit" disabled={exchangeLoading}>
      {exchangeLoading ? "Sending..." : "Send Exchange Offer"}
    </button>

    <button
      type="button"
      onClick={() => setShowExchangeForm(false)}
    >
      Cancel
    </button>
  </form>
)}
<div className="hero-actions">
  <button
    className="btn primary"
    onClick={() => startConversation(selectedBook)}
  >
    Message seller
  </button>

  <button
    className="btn secondary"
    onClick={() => {
      if (!user) {
        setNotice("Please log in to make an exchange offer.");
        go("Login");
        return;
      }

      if (!selectedBook.seller_id) {
        setNotice("This demo book has no real seller.");
        return;
      }

      if (selectedBook.seller_id === user.id) {
        setNotice("You cannot exchange your own book.");
        return;
      }

      setShowExchangeForm(true);
    }}
  >
    Exchange
  </button>

  <button
    className="btn secondary"
    onClick={() => toggleWish(selectedBook.id)}
  >
    {wishlist.includes(selectedBook.id)
      ? "Saved to wishlist"
      : "Add to wishlist"}
  </button>
</div>
            
          </div>
        </div>
      </section>
    );
    /* =========================
     DASHBOARD
  ========================= */

  const Dashboard = () => {
    const myBooks = books.filter(
      (book) => book.seller_id === user?.id
    );

    return (
      <section className="section page-section">
        <div className="exchange-requests">
  <h2>Incoming Exchange Requests</h2>
  <p className="muted">
    Manage book exchange offers from other readers.
  </p>
</div>
        <span className="eyebrow">YOUR BOOKLOOP</span>
        <h1>My dashboard</h1>

        <p className="muted">
          Welcome back, {user?.user_metadata?.full_name || user?.email}.
        </p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <span>My listings</span>
            <h2>{myBooks.length}</h2>
          </div>

          <div className="dashboard-card">
            <span>Wishlist</span>
            <h2>{wishlist.length}</h2>
          </div>

          <div className="dashboard-card">
            <span>Available books</span>
            <h2>{books.length}</h2>
          </div>
        </div>

        <div className="section-heading">
          <h2>My listed books</h2>

          <button
            className="btn primary"
            onClick={() => go("Sell a Book")}
          >
            + List a book
          </button>
        </div>

        {myBooks.length > 0 ? (
          <div className="book-grid">
            {myBooks.map(bookCard)}
          </div>
        ) : (
          <div className="empty-panel">
            <h3>You haven't listed any books yet.</h3>
            <p>Give your old books a new home.</p>

            <button
              className="btn primary"
              onClick={() => go("Sell a Book")}
            >
              Sell your first book
            </button>
          </div>
        )}
      </section>
    );
  };

  /* =========================
     WISHLIST
  ========================= */

  const Wishlist = () => {
    const savedBooks = books.filter((book) =>
      wishlist.includes(book.id)
    );

    return (
      <section className="section page-section">
        <span className="eyebrow">YOUR SAVED COLLECTION</span>
        <h1>My wishlist</h1>

        <p className="muted">
          Books you have saved for later.
        </p>

        {savedBooks.length > 0 ? (
          <div className="book-grid">
            {savedBooks.map(bookCard)}
          </div>
        ) : (
          <div className="empty-panel">
            <h3>Your wishlist is waiting for its first book.</h3>
            <p>Explore the marketplace and save books you like.</p>

            <button
              className="btn primary"
              onClick={() => go("Explore Books")}
            >
              Explore books
            </button>
          </div>
        )}
      </section>
    );
  };

  /* =========================
     MESSAGES
  ========================= */

  /* =========================
     REAL MESSAGES PAGE
  ========================= */

  const Messages = () => {
    useEffect(() => {
      if (user) {
        loadConversations();
      }
    }, [user]);

    return (
      <section className="section page-section">
        <span className="eyebrow">CONNECT WITH READERS</span>
        <h1>Messages</h1>

        {!user ? (
          <div className="empty-panel">
            <h3>Log in to view your messages.</h3>
            <button
              className="btn primary"
              onClick={() => go("Login")}
            >
              Log in
            </button>
          </div>
        ) : (
          <div className="chat-layout">

            {/* CONVERSATION LIST */}

            <div className="conversation-list">
              <h2>Your conversations</h2>

              {conversations.length === 0 && (
                <p className="muted">
                  No conversations yet.
                </p>
              )}

              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className={
                    activeConversation?.id === conversation.id
                      ? "conversation-item active"
                      : "conversation-item"
                  }
                  onClick={() =>
                    loadConversationMessages(conversation)
                  }
                >
                  <strong>
                    Conversation
                  </strong>

                  <small>
                    Book ID: {conversation.book_id}
                  </small>
                </button>
              ))}
            </div>

            {/* CHAT WINDOW */}

            <div className="chat-window">
              {!activeConversation ? (
                <div className="empty-panel">
                  <h3>Select a conversation</h3>
                  <p>
                    Choose a conversation to start messaging.
                  </p>
                </div>
              ) : (
                <>
                  <div className="chat-header">
                    <h3>BookLoop conversation</h3>
                    <span className="muted">
                      Private chat
                    </span>
                  </div>

                  <div className="chat-messages">
                    {messageLoading ? (
                      <p>Loading messages...</p>
                    ) : conversationMessages.length === 0 ? (
                      <p className="muted">
                        Start the conversation!
                      </p>
                    ) : (
                      conversationMessages.map((message) => (
                        <div
                          key={message.id}
                          className={
                            message.sender_id === user.id
                              ? "message-bubble own-message"
                              : "message-bubble"
                          }
                        >
                          <p>{message.content}</p>

                          <small>
                            {message.sender_id === user.id
                              ? "You"
                              : "Other reader"}
                          </small>
                        </div>
                      ))
                    )}
                  </div>

                  <form
                    className="chat-input-form"
                    onSubmit={sendMessage}
                  >
                    <input
                      type="text"
                      placeholder="Write a message..."
                      value={messageText}
                      onChange={(e) =>
                        setMessageText(e.target.value)
                      }
                    />

                    <button
                      className="btn primary"
                      type="submit"
                      disabled={!messageText.trim()}
                    >
                      Send
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </section>
    );
  };
  /* =========================
     PROFILE
  ========================= */

  const Profile = () => (
    <section className="section page-section narrow">
      <span className="eyebrow">YOUR READER PROFILE</span>
      <h1>My profile</h1>

      {!user ? (
        <div className="empty-panel">
          <p>Please log in to view your profile.</p>

          <button
            className="btn primary"
            onClick={() => go("Login")}
          >
            Log in
          </button>
        </div>
      ) : (
        <div className="form-card profile-card">
          <div className="profile-avatar">
            {(user.user_metadata?.full_name || user.email || "R")
              .charAt(0)
              .toUpperCase()}
          </div>

          <h2>
            {user.user_metadata?.full_name || "BookLoop Reader"}
          </h2>

          <p className="muted">{user.email}</p>

          <div className="profile-info">
            <p>
              <strong>Account:</strong> Registered BookLoop member
            </p>

            <p>
              <strong>My listings:</strong>{" "}
              {books.filter(
                (book) => book.seller_id === user.id
              ).length}
            </p>
          </div>

          <button
            className="btn secondary full"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      )}
    </section>
  );

  /* =========================
     NOTIFICATIONS
  ========================= */

  const Notifications = () => (
    <section className="section page-section">
      <span className="eyebrow">STAY UPDATED</span>
      <h1>Notifications</h1>

      {!user ? (
        <div className="empty-panel">
          <p>Log in to see your notifications.</p>

          <button
            className="btn primary"
            onClick={() => go("Login")}
          >
            Log in
          </button>
        </div>
      ) : (
        <div className="empty-panel">
          <h3>You're all caught up!</h3>
          <p>
            Updates about your listings, messages and exchanges
            will appear here.
          </p>
        </div>
      )}
    </section>
  );

  /* =========================
     PAGE SELECTION
  ========================= */

  const pages = {
    Home: <Home />,
    "Explore Books": <Explore />,
    "Sell a Book": <Sell />,
    "Book Details": <Details />,
    Dashboard: <Dashboard />,
    Wishlist: <Wishlist />,
    Messages: <Messages />,
    Profile: <Profile />,
    Notifications: <Notifications />,
    Login: <Login />,
    "Sign Up": <Signup />
  };

  /* =========================
     MAIN APP
  ========================= */

  return (
    <div className="app">
      <header className="site-header">
        <button
          className="logo"
          onClick={() => go("Home")}
        >
          Book<span>Loop</span>
        </button>

        <nav className="main-nav">
          {navItems.map((item) => (
            <button
              key={item}
              className={page === item ? "nav-link active" : "nav-link"}
              onClick={() => go(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="header-link"
            onClick={() => go("Wishlist")}
          >
            ♡ Wishlist
          </button>

          {user ? (
            <button
              className="btn primary"
              onClick={() => go("Profile")}
            >
              My account
            </button>
          ) : (
            <button
              className="btn primary"
              onClick={() => go("Login")}
            >
              Log in
            </button>
          )}

          <button
            className="notification-button"
            onClick={() => go("Notifications")}
            aria-label="Notifications"
          >
            ♧
          </button>
        </div>
      </header>

      <main>
        {pages === "Sell a Book"? Sell() : pages[page] || <Home />}
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <button
              className="logo footer-logo"
              onClick={() => go("Home")}
            >
              Book<span>Loop</span>
            </button>

            <p>
              Discover books. Share stories. Save more.
            </p>
          </div>

          <div className="footer-links">
            <button onClick={() => go("Explore Books")}>
              Explore books
            </button>

            <button onClick={() => go("Sell a Book")}>
              Sell a book
            </button>

            <button onClick={() => go("Messages")}>
              Messages
            </button>

            <button onClick={() => go("Profile")}>
              My profile
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 BookLoop. Made for readers, by readers.</p>
          <p>Give every book a second life.</p>
        </div>
      </footer>

      {notice && (
        <div className="toast">
          <span>{notice}</span>

          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default App;