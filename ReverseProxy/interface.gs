main = function
    get_custom_object.ret = null
    if active_user != "root" then
        shell = get_shell("root", "password")
        if typeof(shell) != "shell" then return print("Proxy server down for maintenance.")
        return shell.launch(program_path)
    end if
    if not params then return print("Hidden service name not found!")
    serviceName = params[0]
    shell = get_shell
    comp = shell.host_computer
    metaxploit = include_lib("/root/metaxploit.so")
    if typeof(metaxploit) != "MetaxploitLib" then return print("Proxy server down for maintenance.")
    servicesFile = comp.File("/root/hidden_services")
    if typeof(servicesFile) != "file" then return print("Proxy server down for maintenance.")
    servicesString = servicesFile.get_content
    if typeof(servicesString) != "string" then return print("Proxy server down for maintenance.")
    found = false
    for service in servicesString.split(char(10))
        if not service then continue
        parts = service.split(" ")
        if not parts then continue
        if len(parts) != 6 then continue
        if parts[0] != serviceName then continue
        serviceIp = parts[1]
        servicePort = to_int(parts[2])
        if typeof(servicePort) != "number" then continue
        serviceMem = parts[3]
        serviceVal = parts[4]
        servicePath = parts[5]
        found = true
    end for
    if not found then return print("Proxy server down for maintenance.")
    netSession = metaxploit.net_use(serviceIp, servicePort)
    if typeof(netSession) != "NetSession" then return print("Proxy server down for maintenance.")
    metaLib = netSession.dump_lib
    if typeof(metaLib) != "MetaLib" then return print("Proxy server down for maintenance.")
    remote = metaLib.overflow(serviceMem, serviceVal)
    if typeof(remote) != "shell" then return print("server down for maintenance.")
    return remote.launch(servicePath, params[1:].join(" "))
end function
main