import {Badge} from "@/components/ui/badge"
import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Github, Linkedin, Mail, ExternalLink, Code, Database, Coffee, Terminal, Cpu, Zap} from "lucide-react"

export default function Portfolio() {
    return (
        <div
            className="min-h-screen bg-gradient-to-br from-orange-950 via-red-950 to-blue-950 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-orange-600 hover:scrollbar-thumb-orange-500">
            {/* Navigation */}
            <nav
                className="fixed top-0 w-full bg-gradient-to-r from-orange-900/90 to-red-900/90 backdrop-blur-sm border-b-2 border-orange-500 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Coffee className="h-8 w-8 text-orange-400"/>
                                <div
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                            </div>
                            <span className="font-bold text-2xl text-white font-mono">Antonio.java</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <a
                                href="#about"
                                className="text-orange-200 hover:text-orange-400 transition-colors duration-200 font-mono text-sm"
                            >
                                // about()
                            </a>
                            <a
                                href="#skills"
                                className="text-orange-200 hover:text-orange-400 transition-colors duration-200 font-mono text-sm"
                            >
                                // skills()
                            </a>
                            <a
                                href="#projects"
                                className="text-orange-200 hover:text-orange-400 transition-colors duration-200 font-mono text-sm"
                            >
                                // projects()
                            </a>
                            <a
                                href="#experience"
                                className="text-orange-200 hover:text-orange-400 transition-colors duration-200 font-mono text-sm"
                            >
                                // experience()
                            </a>
                            <a
                                href="#contact"
                                className="text-orange-200 hover:text-orange-400 transition-colors duration-200 font-mono text-sm"
                            >
                                // contact()
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 text-6xl font-mono text-orange-500 rotate-12">{}</div>
                    <div className="absolute top-40 right-20 text-4xl font-mono text-red-500 -rotate-12">;</div>
                    <div className="absolute bottom-40 left-20 text-5xl font-mono text-blue-500 rotate-45">@</div>
                    <div className="absolute bottom-20 right-10 text-3xl font-mono text-orange-500">public</div>
                    <div className="absolute top-60 left-1/2 text-2xl font-mono text-red-400">static</div>
                </div>

                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <div className="mb-8">
                        <div className="relative inline-block mb-6">
                            <img
                                src="/java-social-icon.png"
                                alt="Antonio Di Giulio"
                                className="w-36 h-36 rounded-full mx-auto border-4 border-orange-500 shadow-2xl shadow-orange-500/20"
                            />
                            <div
                                className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                                <Coffee className="h-4 w-4 text-white"/>
                            </div>
                        </div>

                        <div
                            className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-orange-500/30 shadow-2xl shadow-orange-500/10">
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 font-mono">
                                <span className="text-orange-400">public class</span>
                                <span className="text-red-400 block mt-2">AntonioDiGiulio</span>
                                <span className="text-blue-400 block text-3xl md:text-4xl">extends JavaDeveloper</span>
                            </h1>
                            <div
                                className="text-lg text-orange-200 max-w-2xl mx-auto leading-relaxed font-mono bg-slate-800/50 p-4 rounded-lg border border-orange-500/20">
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <span className="text-green-400">// </span>
                                <span>I build cool stuff with Java ☕ Been coding for 6+ years and still love it.</span>
                                <br/>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <span className="text-green-400">// </span>
                                <span>When I&#39;m not debugging, you&#39;ll find me building something cool.</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 mt-8">
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold font-mono shadow-lg"
                            asChild
                        >
                            <a href="mailto:antodg95@gmail.com">
                                <Mail className="mr-2 h-5 w-5"/>
                                execute(&#34;contact&#34;)
                            </a>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 bg-transparent font-mono"
                            asChild
                        >
                            <a
                                href="https://github.com/antodg95"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Github className="mr-2 h-5 w-5"/>
                                viewSource()
                            </a>
                        </Button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about"
                     className="py-20 px-6 bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-white font-mono mb-2">
                            <span className="text-orange-400">public</span> <span
                            className="text-blue-400">String</span>{" "}
                            <span className="text-white">aboutMe()</span>
                        </h2>
                        <div className="text-orange-300 font-mono">A bit about me</div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="bg-slate-800/60 p-6 rounded-lg border-l-4 border-orange-500">
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <div className="text-green-400 font-mono text-sm mb-2">/* Career Journey */</div>
                                <p className="text-slate-300 text-lg leading-relaxed">
                                    So here&#39;s the deal - I&#39;ve been writing Java code for over 6 years now, and honestly?
                                    I still get
                                    excited about a clean piece of code. Started with simple web apps, now I&#39;m building
                                    systems that
                                    handle millions of requests without breaking a sweat.
                                </p>
                            </div>

                            <div className="bg-slate-800/60 p-6 rounded-lg border-l-4 border-red-500">
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <div className="text-green-400 font-mono text-sm mb-2">/* What Drives Me */</div>
                                <p className="text-slate-300 text-lg leading-relaxed">
                                    I&#39;m that guy who actually enjoys refactoring legacy code (weird, I know). Love
                                    working with Spring
                                    Boot, getting my hands dirty with microservices, and figuring out why that one test
                                    is failing at 2
                                    AM. Coffee is definitely involved in most of my best solutions.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">
                                    @CoffeeEnthusiast
                                </Badge>
                                <Badge
                                    className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">@CodeReviewer</Badge>
                                <Badge
                                    className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">@BugHunter</Badge>
                                <Badge
                                    className="bg-green-500/20 text-green-400 border-green-500/30 font-mono">@AlwaysLearning</Badge>
                            </div>
                        </div>

                        <div className="bg-slate-800/60 p-8 rounded-lg border-2 border-orange-500/30">
                            <div className="text-orange-400 font-mono text-lg mb-6">DeveloperStats</div>
                            <div className="space-y-4 ml-4">
                                <div className="flex items-center gap-3">
                                    <Code className="h-6 w-6 text-orange-500"/>
                                    <span className="text-white font-mono">experience: 6 years</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Database className="h-6 w-6 text-blue-500"/>
                                    <span className="text-white font-mono">scalable: always</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Coffee className="h-6 w-6 text-orange-500"/>
                                    <span className="text-white font-mono">coffee: Double.MAX_VALUE</span>
                                </div>
                            </div>
                            <div className="text-orange-400 font-mono text-lg mt-6"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-white font-mono mb-2">
                            <span className="text-orange-400">public</span>{" "}
                            <span className="text-blue-400">Map&lt;String, List&lt;String&gt;&gt;</span>{" "}
                            <span className="text-white">getSkills()</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/30 hover:border-orange-500 transition-all duration-300">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <Terminal className="h-6 w-6 text-orange-500"/>
                                    <CardTitle className="text-orange-400 font-mono">CoreJavaSkills.class</CardTitle>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-orange-300 font-mono">// My daily
                                    drivers</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">Java
                                        17+</Badge>
                                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">Spring
                                        Boot</Badge>
                                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">
                                        Spring Security
                                    </Badge>
                                    <Badge
                                        className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">Hibernate</Badge>
                                    <Badge
                                        className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">JPA</Badge>
                                    <Badge
                                        className="bg-orange-500/20 text-orange-400 border-orange-500/30 font-mono">Maven</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-red-500/30 hover:border-red-500 transition-all duration-300">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <Cpu className="h-6 w-6 text-red-500"/>
                                    <CardTitle className="text-red-400 font-mono">CloudArchitecture.class</CardTitle>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-red-300 font-mono">// Making things
                                    scale</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    <Badge
                                        className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">Microservices</Badge>
                                    <Badge
                                        className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">Docker</Badge>
                                    <Badge
                                        className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">Kubernetes</Badge>
                                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">REST
                                        APIs</Badge>
                                    <Badge
                                        className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">GraphQL</Badge>
                                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30 font-mono">Event
                                        Driven</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500/30 hover:border-blue-500 transition-all duration-300">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <Zap className="h-6 w-6 text-blue-500"/>
                                    <CardTitle className="text-blue-400 font-mono">DataDevOps.class</CardTitle>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-blue-300 font-mono">// The supporting
                                    cast</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">PostgreSQL</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">MongoDB</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">Redis</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">Kafka</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">Jenkins</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">Git</Badge>
                                    <Badge
                                        className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">JUnit</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects"
                     className="py-20 px-6 bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-white font-mono mb-2">
                            <span className="text-orange-400">public</span> <span
                            className="text-blue-400">List&lt;Project&gt;</span>{" "}
                            <span className="text-white">getCoolProjects()</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/30 hover:border-orange-500 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-white font-mono">ECommerceBeast.java</CardTitle>
                                    <ExternalLink className="h-5 w-5 text-orange-400"/>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-orange-300 font-mono">
                                    // Handles 100k+ daily transactions like a champ
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-300 mb-4 font-mono text-sm leading-relaxed">
                                    This was a fun one! Built a complete e-commerce platform that doesn&#39;t crash when
                                    everyone decides to
                                    shop at the same time. Used microservices (because monoliths are scary), Kafka for
                                    when services need
                                    to gossip, and made sure everything talks to each other nicely.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 font-mono">
                                        Spring Boot
                                    </Badge>
                                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 font-mono">
                                        Kafka
                                    </Badge>
                                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 font-mono">
                                        PostgreSQL
                                    </Badge>
                                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 font-mono">
                                        Docker
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-red-500/30 hover:border-red-500 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-white font-mono">RealtimeDashboard.java</CardTitle>
                                    <ExternalLink className="h-5 w-5 text-red-400"/>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-red-300 font-mono">// Millions of events, zero
                                    drama</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-300 mb-4 font-mono text-sm leading-relaxed">
                                    Ever wanted to watch millions of data points flow in real-time without your browser
                                    crying? That&#39;s
                                    what this does. Used reactive programming because blocking is for traffic, not code.
                                    WebSockets keep
                                    everything live and Redis makes sure it&#39;s fast.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="border-red-500/30 text-red-400 font-mono">
                                        Spring WebFlux
                                    </Badge>
                                    <Badge variant="outline" className="border-red-500/30 text-red-400 font-mono">
                                        Redis
                                    </Badge>
                                    <Badge variant="outline" className="border-red-500/30 text-red-400 font-mono">
                                        WebSocket
                                    </Badge>
                                    <Badge variant="outline" className="border-red-500/30 text-red-400 font-mono">
                                        AWS
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500/30 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-white font-mono">BankingAPIGateway.java</CardTitle>
                                    <ExternalLink className="h-5 w-5 text-blue-400"/>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-blue-300 font-mono">
                                    // Fort Knox level security, but user-friendly
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-300 mb-4 font-mono text-sm leading-relaxed">
                                    Banks don&#39;t mess around with security, and neither do I. Built an API gateway that&#39;s
                                    tighter than a
                                    pickle jar but still lets legitimate requests through smoothly. 99.99% uptime
                                    because downtime in
                                    banking is basically a four-letter word.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="border-blue-500/30 text-blue-400 font-mono">
                                        Spring Gateway
                                    </Badge>
                                    <Badge variant="outline" className="border-blue-500/30 text-blue-400 font-mono">
                                        OAuth2
                                    </Badge>
                                    <Badge variant="outline" className="border-blue-500/30 text-blue-400 font-mono">
                                        Kubernetes
                                    </Badge>
                                    <Badge variant="outline" className="border-blue-500/30 text-blue-400 font-mono">
                                        Prometheus
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-green-500/30 hover:border-green-500 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/20">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-white font-mono">SmartInventory.java</CardTitle>
                                    <ExternalLink className="h-5 w-5 text-green-400"/>
                                </div>
                                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                                <CardDescription className="text-green-300 font-mono">
                                    // Knows what you need before you do
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-300 mb-4 font-mono text-sm leading-relaxed">
                                    Built for a logistics company that was tired of playing &#34;guess how much stuff we
                                    have.&#34; This system
                                    tracks everything in real-time, predicts when you&#39;re running low, and even orders
                                    more stuff
                                    automatically. It&#39;s like having a really smart assistant who never forgets anything.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="border-green-500/30 text-green-400 font-mono">
                                        Spring Boot
                                    </Badge>
                                    <Badge variant="outline" className="border-green-500/30 text-green-400 font-mono">
                                        JPA
                                    </Badge>
                                    <Badge variant="outline" className="border-green-500/30 text-green-400 font-mono">
                                        MySQL
                                    </Badge>
                                    <Badge variant="outline" className="border-green-500/30 text-green-400 font-mono">
                                        Thymeleaf
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-white font-mono mb-2">
                            <span className="text-orange-400">public</span> <span
                            className="text-blue-400">Timeline</span>{" "}
                            <span className="text-white">getExperience()</span>
                        </h2>
                    </div>

                    <div className="space-y-8">
                        <Card
                            className="bg-gradient-to-r from-slate-800 to-slate-900 border-l-4 border-orange-500 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                            <CardHeader>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <CardTitle
                                            className="text-white font-mono">JavaArchitectureSeniorSpecialist</CardTitle>
                                        <CardDescription className="text-orange-400 font-semibold font-mono">
                                            Sisal S.p.A.
                                        </CardDescription>
                                    </div>
                                    <Badge variant="outline"
                                           className="border-orange-500/50 text-orange-300 w-fit font-mono">
                                        2022 - Present
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="text-slate-300 space-y-2 font-mono text-sm">
                                    <li>• <strong>Designed and implemented a centralized Identity Provider</strong> to
                                        unify retail user management across multiple company
                                        portals, replacing previously isolated and inconsistent user databases. Built
                                        with <strong>Spring Boot, MongoDB,</strong> and
                                        integrated with <strong>Microsoft Active Directory,</strong> the solution
                                        ensured a <strong>single, consistent user identity across platforms</strong>
                                        and enforced <strong>company-wide security policies,</strong> such as password
                                        expiration and complexity requirements
                                    </li>
                                    <li>• <strong>Led the design and implementation of a high-performance backend
                                        infrastructure</strong> to support ~30,000 users per
                                        hour connecting via physical terminals in a multinational lottery system, tasked
                                        with ensuring reliable logins, OTA
                                        updates, and game enablement. Used Java 17 + Spring, Kafka, and Kubernetes,
                                        resulting in a <strong>stable, scalable system
                                            adopted across multiple countries</strong></li>
                                    <li>• <strong>Developed and maintained API management
                                        infrastructure</strong> with <strong>Apache reverse proxy</strong> and <strong>Kong
                                        API Gateway</strong>,
                                        extending functionality through <strong>custom LUA scripting</strong> to enforce
                                        security policies, manage access control, and
                                        transform traffic as needed — resulting in <strong>more secure and manageable
                                            API ecosystems</strong></li>
                                    <li>• <strong>Automated CI/CD pipelines</strong> and managed Kubernetes deployments
                                        to support DevOps initiatives. Implemented
                                        Jenkins, GitHub Actions, and ArgoCD, resulting in <strong>faster release cycles
                                            and reduced deployment errors.</strong></li>
                                    <li>• <strong>Acted as senior developer and code quality gatekeeper</strong> in a
                                        remote, cross-functional team distributed across Italy
                                        and abroad. Responsible for conducting code reviews and approving pull requests,
                                        consistently applying best practices
                                        and clean code principles, leading to <strong>increased team efficiency and
                                            reduced bug rates</strong></li>
                                </ul>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-r from-slate-800 to-slate-900 border-l-4 border-red-500 hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300">
                            <CardHeader>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <CardTitle className="text-white font-mono">JavaBackEndDeveloper</CardTitle>
                                        <CardDescription className="text-red-400 font-semibold font-mono">Omicron
                                            Consulting</CardDescription>
                                    </div>
                                    <Badge variant="outline" className="border-red-500/50 text-red-300 w-fit font-mono">
                                        2021 - 2022
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="text-slate-300 space-y-2 font-mono text-sm">
                                    <li>• <strong>Designed and maintained distributed systems</strong>for critical
                                        operations in sectors like betting and sustainability,
                                        translating complex business needs into technical solutions. Applied
                                        microservices architecture, Kafka, Redis, and
                                        Prometheus stack, enabling <strong>modular, monitorable, and scalable software
                                            delivery.</strong></li>
                                    <li>• <strong>Handled on-call responsibilities for production systems</strong>,
                                        using <strong>Kibana</strong> and <strong>Splunk</strong> to perform real-time
                                        log analysis
                                        and troubleshoot incidents, contributing to reduced downtime and faster incident
                                        response.
                                    </li>

                                </ul>
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-gradient-to-r from-slate-800 to-slate-900 border-l-4 border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                            <CardHeader>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <CardTitle
                                            className="text-white font-mono">JunionJavaBackEndDeveloper</CardTitle>
                                        <CardDescription className="text-blue-400 font-semibold font-mono">Alten
                                            Italia</CardDescription>
                                    </div>
                                    <Badge variant="outline"
                                           className="border-blue-500/50 text-blue-300 w-fit font-mono">
                                        2019 - 2021
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="text-slate-300 space-y-2 font-mono text-sm">
                                    <li>• <strong>Developed an automated invoicing
                                        system</strong> using <strong>Java</strong> and <strong>Oracle DB</strong> to
                                        generate <strong>PDF and CSV invoices</strong> based on
                                        consumption of Italy’s <strong>SPID digital identity service</strong>, enabling
                                        a local identity provider to <strong>accurately track usage and
                                            manage client billing.</strong></li>
                                    <li>• <strong>Designed and implemented unit and integration
                                        tests</strong> using <strong>JUnit</strong> and <strong>Mockito</strong>,
                                        ensuring high test coverage and early
                                        detection of regressions, which contributed to a more stable and maintainable
                                        codebase.
                                    </li>
                                    <li>• <strong>Integrated monitoring solutions using Prometheus and
                                        Grafana</strong> to provide <strong>real-time system metrics and
                                        dashboards</strong>, enabling <strong>proactive issue detection and faster
                                        troubleshooting</strong> in production environments.
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact"
                     className="py-20 px-6 bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="mb-8">
                        <h2 className="text-4xl font-bold text-white font-mono mb-2">
                            <span className="text-orange-400">public</span> <span
                            className="text-blue-400">void</span>{" "}
                            <span className="text-white">startCollaboration()</span>
                        </h2>
                        <div className="text-orange-300 font-mono">Let&#39;s build something cool together</div>
                    </div>

                    <div className="bg-slate-800/60 p-8 rounded-lg border-2 border-orange-500/30 mb-8">
                        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto font-mono leading-relaxed">
                            Got an interesting project? Need someone to untangle some legacy code? Or just want to chat
                            about Java
                            over coffee? I&#39;m always up for a good conversation and new challenges.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold font-mono"
                            asChild
                        >
                            <a href="mailto:antodg95@gmail.com">
                                <Mail className="mr-2 h-5 w-5"/>
                                antodg95@gmail.com
                            </a>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 bg-transparent font-mono"
                            asChild
                        >
                            <a
                                href="https://www.linkedin.com/in/antoniodigiulio95/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Linkedin className="mr-2 h-5 w-5"/>
                                LinkedIn
                            </a>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 bg-transparent font-mono"
                            asChild
                        >
                            <a
                                href="https://github.com/antodg95"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Github className="mr-2 h-5 w-5"/>
                                GitHub
                            </a>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 border-t-2 border-orange-500/30">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-slate-400 font-mono">
                        {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                        <span className="text-green-400">// </span>© 2025 Antonio Di Giulio. Made with ☕ and lots of
                        Java magic.
                    </p>
                </div>
            </footer>
        </div>
    )
}
